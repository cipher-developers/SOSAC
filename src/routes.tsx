// routesConfig.js
import Home from "./Home";
import About from "./About";
import { Navigate } from "react-router-dom";
import { ReactNode } from "react";
import SignIn from "./components/Authentication/SignIn";
import SignUp from "./components/Authentication/SignUp";
import Dashboard from "./components/Dashboard/Dashboard";

export interface RouteConfig {
  path: string;
  element: ReactNode;
}

const routes = (currentUser: any): RouteConfig[] =>
  [
    { path: "*", element: <Navigate to="/login" /> },
    { path: "/home", element: <Home /> },
    { path: "/about", element: <About /> },
    { path: "/login", element: <SignIn /> },
    { path: "/signup", element: <SignUp /> },
    currentUser && { path: "/dashboard", element: <Dashboard /> },
  ].filter(Boolean);

export default routes;
