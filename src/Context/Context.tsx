import axios from "axios";
import React, { createContext, useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { socketListeners } from "../interfaces/socket.interface";
import { User } from "../../generated/models/User";

interface GlobalContextType {
  user: User | null;
  updateUser: (data: User) => void;
  loginUser: (data: User, token: string) => void;
  loading: boolean;
  socket: any;
  logoutUser: () => void;
}

// function useForceUpdate() {
//   const [value, setValue] = useState(0);
//   return () => setValue((value) => value + 1);
//   console.log(value);
// }

export const GlobalContext = createContext<GlobalContextType>({
  user: null,
  loginUser: () => {},
  updateUser: () => {},
  loading: false,
  socket: null,
  logoutUser: () => {},
});

const Context = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const socketRef = useRef<any>(null);
  // const forceUpdate = useForceUpdate();
  const [forceUpdateState, setForceUpdate] = useState(false);

  useEffect(() => {
    setLoading(true);
    const currentUser = localStorage.getItem("currentUser");
    const currentToken = localStorage.getItem("currentUserToken");

    if (currentUser) {
      setUser(JSON.parse(currentUser));
      if (currentToken) {
        axios.defaults.headers.Authorization = `Bearer ${currentToken}`;
      }
    }
    setLoading(false);
  }, []);

  // Connect Socket when `user` changes
  useEffect(() => {
    if (user) {
      connectSocket();
    } else if (socketRef.current) {
      socketRef.current.disconnect(); // Disconnect when `user` is null or undefined
      socketRef.current = null;
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect(); // Clean up socket on unmount
        socketRef.current = null;
      }
    };
  }, [user]);

  const connectSocket = () => {
    const currentToken = localStorage.getItem("currentUserToken");

    const socket = io(
      `${import.meta.env.VITE_APP_SOCKET_BASE_URL}?token=${currentToken}`,
      { transports: ["websocket", "polling"] }
    );

    // Attach the socket to the ref
    socketRef.current = socket;

    // Example of handling socket events
    socket.on("connect", () => {
      console.log("Socket connected with id:", socket.id);
      setForceUpdate(!forceUpdateState); // Trigger re-render if socket connected
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected");
      socketRef.current = null;
    });

    socket.on(socketListeners.JOIN, (data) => {
      console.log("Joined:", data);
    });

    socket.on(socketListeners.MESSAGE, (data) => {
      console.log("New message received:", data);
    });
  };

  const loginUser = (user: User, token: string) => {
    setUser(user);
    axios.defaults.headers.Authorization = `Bearer ${token}`;

    localStorage.setItem("currentUser", JSON.stringify(user));
    localStorage.setItem("currentUserToken", token);
  };

  const logoutUser = () => {
    socketRef.current?.disconnect();
    socketRef.current = null;

    setUser(null);
    localStorage.removeItem("currentUser");
    localStorage.removeItem("currentUserToken");

    // Remove authorization header
    delete axios.defaults.headers.Authorization;
  };
  const updateUser = (user: User) => {
    setUser(user);
    localStorage.setItem("currentUser", JSON.stringify(user));
  };

  return (
    <GlobalContext.Provider
      value={{
        socket: socketRef.current, // for some reason socketRef isn't changing, so we had to pass socket.curent
        user,
        updateUser, // just for checking
        logoutUser,
        loginUser,
        loading,
        // breadcrumb,
      }}
    >
      {/* Here we want children to not-mount, so we can first load user properly then routes will stay same */}
      {!loading && children}
    </GlobalContext.Provider>
  );
};

export default Context;
