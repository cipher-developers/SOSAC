// routesConfig.js
import Home from "./Home";
import About from "./About";
import { Navigate, Outlet } from "react-router-dom";
import { ReactNode } from "react";
import SignIn from "./components/Authentication/SignIn";
import SignUp from "./components/Authentication/SignUp";
import Dashboard from "./components/Dashboard/Dashboard";
import ForgotPassword from "./components/Authentication/ForgotPassword";
import ResetPassword from "./components/Authentication/ResetPassword";
import VerifyOtp from "./components/Authentication/VerifyOtp";

export interface RouteConfig {
  path: string;
  element: ReactNode;
  children?: RouteConfig[];
}

const DashboardRoutes = [{ path: "/dashboard", element: <Dashboard /> }];

const routes = (currentUser: any): RouteConfig[] => [
  { path: "*", element: <Navigate to="/login" /> },

  {
    path: "/",
    element: !currentUser ? <Outlet /> : <Navigate to="/dashboard" />,
    children: [
      { path: "forgotpassword", element: <ForgotPassword /> },
      { path: "resetpassword/:email", element: <ResetPassword /> },
      { path: "verifyotp/:email", element: <VerifyOtp /> },
      { path: "login", element: <SignIn /> },
      { path: "signup", element: <SignUp /> },
      { path: "", element: <Navigate to="/login" /> },
    ],
  },

  {
    path: "/",
    element: currentUser ? <Outlet /> : <Navigate to="/login" />,
    children: DashboardRoutes,
  },

  // Additional Public Routes
  { path: "/home", element: <Home /> },
  { path: "/about", element: <About /> },
];

export default routes;
