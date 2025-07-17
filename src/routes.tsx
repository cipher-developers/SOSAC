// routesConfig.js
import { ReactNode } from "react";
import { lazy, Suspense } from "react";
import { Navigate } from "react-router-dom";

import Home from "./pages/PublicPages/Home/Home";
import Register from "./components/Login/Register";
import Login from "./components/Login/Login";
import CartPage from "./components/Cartpage";
import Privircy from "./pages/PublicPages/Privicy-Policies/Privicy";
import Condition from "./pages/PublicPages/Conditions/Condition";
import Newupdates from "./pages/PublicPages/New&Updates/Newupdates";
import Details from "./pages/PublicPages/Details/Details";
import Support from "./pages/PublicPages/Support/Support";
import Impact from "./pages/PublicPages/Impact/Impact";
import Project from "./pages/PublicPages/Project/Project";
import Projects from "./pages/PublicPages/Projects/Projects";
const About = lazy(() => import("./pages/PublicPages/About/About"));

const ContactUs = lazy(() => import("./pages/PublicPages/Contact/ContactUs"));
export interface RouteConfig {
  path: string;
  element: ReactNode;
  children?: RouteConfig[];
}

//Helper Funtion
const withSuspense = (Component: ReactNode) => (
  <Suspense
    fallback={
      <div className="flex h-screen justify-center items-center text-2xl">
        Loading...
      </div>
    }
  >
    {Component}
  </Suspense>
);

const routes = (): RouteConfig[] => [
  { path: "*", element: <Navigate to="/auth" /> },
  { path: "/", element: <Home /> },
  { path: "about", element: withSuspense(<About />) },
  { path: "contactus", element: withSuspense(<ContactUs />) },
  { path: "register", element: withSuspense(<Register />) },
  { path: "login", element: withSuspense(<Login />) },
  { path: "cart", element: withSuspense(<CartPage />) },
  { path: "privicy", element: withSuspense(<Privircy />) },
  { path: "condition", element: withSuspense(<Condition />) },
  { path: "newsupdates", element: withSuspense(<Newupdates />) },
  { path: "details", element: withSuspense(<Details />) },
  { path: "support", element: withSuspense(<Support />) },
  { path: "impact", element: withSuspense(<Impact />) },
  { path: "projects", element: withSuspense(<Projects />) },
  { path: "project", element: withSuspense(<Project />) },
];

export default routes;
