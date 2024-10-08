// routesConfig.js
import Home from "./Home";
import About from "./About";
import { Navigate } from "react-router-dom";
import { ReactNode } from "react";

export interface RouteConfig {
  path: string;
  element: ReactNode;
}

const routes = (): RouteConfig[] => [
  { path: "*", element: <Navigate to="/home" /> },
  { path: "/home", element: <Home /> },
  { path: "/about", element: <About /> },
];

export default routes;
