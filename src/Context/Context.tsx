import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
import { LoginReturnType } from "../../generated/models/LoginReturnType";
import { User } from "../../generated/models/User";

interface GlobalContextType {
  user: User | null;
  loginUser: (data: LoginReturnType) => void;
}

export const GlobalContext = createContext<GlobalContextType>({
  user: null,
  loginUser: () => {},
});

const Context = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");

    if (currentUser) {
      setUser(JSON.parse(currentUser)); 
    }
  }, []);

  const loginUser = (loginData: LoginReturnType) => {
    setUser(loginData.data);

    axios.defaults.headers.Authorization = `Bearer ${loginData.token}`;

    localStorage.setItem("currentUser", JSON.stringify(loginData.data));
    localStorage.setItem("currentUserToken", JSON.stringify(loginData.token));

  };

  return (
    <GlobalContext.Provider
      value={{
        user,
        loginUser,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default Context;
