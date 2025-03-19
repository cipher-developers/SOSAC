// routesConfig.js
import { Navigate, Outlet } from "react-router-dom";
import { ReactNode } from "react";
import SignIn from "./pages/Authentication/Signin";
import Signup from "./pages/Authentication/Signup";
import Dashboard from "./pages/Dashboard/Dashboard";
import ForgotPassword from "./pages/Authentication/ForgotPassword";
import ResetPassword from "./pages/Authentication/ResetPassword";
import VerifyOtp from "./pages/Authentication/VerifyOtp";
import DefaultLayout from "./Layout/DefaultLayout";
import AuthLayout from "./components/AuthLayout/AuthLayout";
import PasswordReset from "./pages/Authentication/PasswordReset";
import ConfirmPassword from "./pages/Authentication/ConfirmPassword";
import AboutYou from "./pages/Authentication/AboutYou";
import AboutOrg from "./pages/Authentication/AboutOrg";

export interface RouteConfig {
  path: string;
  element: ReactNode;
  children?: RouteConfig[];
}

const DashboardRoutes = [{ path: "dashboard", element: <Dashboard /> }];

const routes = (currentUser: any): RouteConfig[] => [
  { path: "*", element: <Navigate to="/auth" /> },

  {
    path: "/",
    element: !currentUser ? <Outlet /> : <Navigate to="/dashboard" />,
    children: [
      { path: "forgotPassword", element: <ForgotPassword /> },
      { path: "resetpassword/:email", element: <PasswordReset /> },
      { path: "verifyotp/:email", element: <VerifyOtp /> },
      { path: "aboutUser", element: <AboutYou /> },
      { path: "aboutOrg", element: <AboutOrg /> },

      {
        path: "sendconfirmemail",
        element: <ConfirmPassword />,
      },
      {
        path: "auth",
        element: <AuthLayout />,
        children: [
          { path: "", element: <SignIn /> },
          { path: "signup", element: <Signup /> },
        ],
      },

      { path: "", element: <Navigate to="/auth" /> },
    ],
  },
  // Protected Routes (Require Authentication)
  {
    path: "/dashboard",
    element: currentUser ? <DefaultLayout /> : <Navigate to="/auth" />,
    children: DashboardRoutes,
  },

  // Additional Public Routes
  // { path: "/", element: <div /> },
];

export default routes;
