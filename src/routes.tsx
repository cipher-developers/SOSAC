// routesConfig.js
import { ReactNode } from "react";
import { Navigate, Outlet } from "react-router-dom";
import DefaultLayout from "./Layout/DefaultLayout";

import AuthLayout from "./pages/Authentication/components/AuthLayout/AuthLayout";
import ConfirmPassword from "./pages/Authentication/ConfirmPassword";
import ForgotPassword from "./pages/Authentication/ForgotPassword";

import PasswordReset from "./pages/Authentication/PasswordReset";
import SignIn from "./pages/Authentication/SignIn";
import Signup from "./pages/Authentication/SignUp";
import UserProfile from "./pages/Authentication/UserProfile";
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
    element: !currentUser ? (
      <Outlet />
    ) : currentUser.isProfileComplete ? (
      <Navigate to="/dashboard" />
    ) : (
      <Navigate to="/userprofile" />
    ),
    children: [
      { path: "forgot-password", element: <ForgotPassword /> },
      // { path: "userprofile", element: <UserProfile /> },
      // { path: "reset-password/:email", element: <PasswordReset /> },
      // { path: "verify-otp/:email", element: <VerifyOtp /> },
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
    element: currentUser ? (
      currentUser.isProfileComplete ? (
        <DefaultLayout />
      ) : (
        <Navigate to="/userprofile" />
      )
    ) : (
      <Navigate to="/auth" />
    ),
    children: DashboardRoutes,
  },
  {
    path: "/userprofile",
    element: currentUser ? <UserProfile /> : <Navigate to="/auth" />,
  },

  // Additional Public Routes
  // { path: "/", element: <div /> },
];

export default routes;
