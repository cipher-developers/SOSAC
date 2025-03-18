import React from "react";

import AuthPreview from "./AuthPreview";
import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <main className="flex min-h-screen flex-col md:flex-row">
      <div className="flex flex-1 items-center justify-center p-6 md:p-10">
        <Outlet />
      </div>
      <div className="hidden bg-blue-50 md:flex md:flex-1">
        <AuthPreview />
      </div>
    </main>
  );
};

export default AuthLayout;
