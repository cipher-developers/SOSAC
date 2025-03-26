// routesConfig.js
import { ReactNode } from "react";
import { Navigate, Outlet } from "react-router-dom";
import DefaultLayout from "./Layout/DefaultLayout";
import AuthLayout from "./components/AuthLayout/AuthLayout";
import ConfirmPassword from "./pages/Authentication/ConfirmPassword";
import ForgotPassword from "./pages/Authentication/ForgotPassword";
import PasswordReset from "./pages/Authentication/PasswordReset";
import SignIn from "./pages/Authentication/SignIn";
import Signup from "./pages/Authentication/SignUp";
import UserProfile from "./pages/Authentication/UserProfile";
import VerifyOtp from "./pages/Authentication/VerifyOtp";
import Dashboard from "./pages/Dashboard/Dashboard";

export interface RouteConfig {
  path: string;
  element: ReactNode;
  children?: RouteConfig[];
}

const DashboardRoutes = [{ path: "", element: <Dashboard /> }];

const routes = (currentUser: any): RouteConfig[] => [
  { path: "*", element: <Navigate to="/auth" /> },

  {
    path: "/",
    element: !currentUser ? <Outlet /> : <Navigate to="/dashboard" />,
    children: [
      { path: "forgotPassword", element: <ForgotPassword /> },
      { path: "userprofile/:id", element: <UserProfile /> },
      { path: "resetpassword/:email", element: <PasswordReset /> },
      { path: "verifyotp/:email", element: <VerifyOtp /> },
      // { path: "aboutorg", element: <AboutOrg /> },

      {
        path: "confirm-password",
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
