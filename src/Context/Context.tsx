import axios from "axios";
import React, { createContext, useEffect, useState } from "react";

export const GlobalContext = createContext({
  user: null,
  loginUser: (data: any) => {},
});

const Context = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");

    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  const loginUser = (data: { user: any; token: string }) => {
    setUser(data.user);

    axios.defaults.headers.Authorization = `Bearer ${data.token}`;

    localStorage.setItem("currentUser", JSON.stringify(data.user));
    localStorage.setItem("currentUserToken", JSON.stringify(data.token));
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
