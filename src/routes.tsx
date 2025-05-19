// routesConfig.js
import { ReactNode } from "react";
import { Navigate, Outlet } from "react-router-dom";
import DefaultLayout from "./Layout/DefaultLayout";

import AuthLayout from "./pages/Authentication/components/AuthLayout/AuthLayout";
import ForgotPassword from "./pages/Authentication/ForgotPassword";

import { User } from "../generated/models/User";
import ResetPassword from "./pages/Authentication/ResetPassword";
import SignIn from "./pages/Authentication/SignIn";
import Signup from "./pages/Authentication/SignUp";
import Dashboard from "./pages/Dashboard/Dashboard";
import Home from "./pages/PublicPages/Home/Home";
import About from "./pages/PublicPages/About/About";
import Product from "./pages/PublicPages/Products/Product";
import Blog from "./pages/PublicPages/Blog/Blog";
import BlogDetails from "./pages/PublicPages/BlogDetails/BlogDetails";
import ProductDetails from "./pages/PublicPages/ProductDetails/ProductDetails";
import Faq from "./pages/PublicPages/Faq/Faq";


// import ContactUs from "./pages/PublicPages/Contact/ContactUs";
import Sustainability from "./pages/PublicPages/Sustainability/Sustainability";
export interface RouteConfig {
  path: string;
  element: ReactNode;
  children?: RouteConfig[];
}

const DashboardRoutes = [{ path: "", element: <Dashboard /> }];

const routes = (currentUser: User | null): RouteConfig[] => [
  { path: "*", element: <Navigate to="/auth" /> },
  { path: "/", element: <Home /> },
  { path: "about", element: <About /> },
  { path: "product", element: <Product /> },
  { path: "blog", element: <Blog /> },
  { path: "blog-detail", element: <BlogDetails /> },
  { path: "product-detail", element: <ProductDetails /> },
  { path: "faq", element: <Faq /> },
  // { path: "contactus", element: <ContactUs /> },
  { path: "sustainability", element: <Sustainability /> },
  {
    path: "/",
    element: !currentUser ? <Outlet /> : <Navigate to="/dashboard" />,
    children: [
      { path: "forgot-password", element: <ForgotPassword /> },
      { path: "reset-password/:encodedlink", element: <ResetPassword /> },
      // { path: "aboutorg", element: <AboutOrg /> },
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
  { path: "/sustainability", element: <Sustainability /> },
];

export default routes;
