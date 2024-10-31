// routesConfig.js
import Home from "./pages/Home";
import About from "./pages/About";
import { Navigate, Outlet } from "react-router-dom";
import { ReactNode } from "react";
import SignIn from "./pages/Authentication/SignIn";
import SignUp from "./pages/Authentication/SignUp";
import Dashboard from "./pages/Dashboard/Dashboard";
import ForgotPassword from "./pages/Authentication/ForgotPassword";
import ResetPassword from "./pages/Authentication/ResetPassword";
import VerifyOtp from "./pages/Authentication/VerifyOtp";
import DefaultLayout from "./Layout/DefaultLayout";

export interface RouteConfig {
  path: string;
  element: ReactNode;
  children?: RouteConfig[];
}

const DashboardRoutes = [{ path: "dashboard", element: <Dashboard /> }];

const routes = (currentUser: any): RouteConfig[] => [
  { path: "*", element: <Navigate to="/login" /> },

  {
    path: "/",
    element: !currentUser ? <Outlet /> : <Navigate to="/dashboard" />,
    children: [
      { path: "forgotPassword", element: <ForgotPassword /> },
      { path: "resetpassword/:email", element: <ResetPassword /> },
      { path: "verifyotp/:email", element: <VerifyOtp /> },
      { path: "login", element: <SignIn /> },
      { path: "signup", element: <SignUp /> },
      { path: "", element: <Navigate to="/login" /> },
    ],
  },

  {
    path: "/",
    element: currentUser ? <DefaultLayout /> : <Navigate to="/login" />,
    children: DashboardRoutes,
  },

  // Additional Public Routes
  { path: "/home", element: <Home /> },
  { path: "/about", element: <About /> },
];

export default routes;
