// routesConfig.js
import { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import Home from "./pages/PublicPages/Home/Home";
import About from "./pages/PublicPages/About/About";
import Product from "./pages/PublicPages/Products/Product";
import Blog from "./pages/PublicPages/Blog/Blog";
import BlogDetails from "./pages/PublicPages/BlogDetails/BlogDetails";
import ProductDetails from "./pages/PublicPages/ProductDetails/ProductDetails";
import Faq from "./pages/PublicPages/Faq/Faq";

import ContactUs from "./pages/PublicPages/Contact/ContactUs";
import Sustainability from "./pages/PublicPages/Sustainability/Sustainability";
import WholeSale from "./pages/PublicPages/WholeSale/Wholesale";
export interface RouteConfig {
  path: string;
  element: ReactNode;
  children?: RouteConfig[];
}

const routes = (): RouteConfig[] => [
  { path: "*", element: <Navigate to="/auth" /> },
  { path: "/", element: <Home /> },
  { path: "about", element: <About /> },
  { path: "product", element: <Product /> },
  { path: "blog", element: <Blog /> },
  { path: "blog-detail/:id", element: <BlogDetails /> },
  { path: "product-detail/:id", element: <ProductDetails /> },
  { path: "faq", element: <Faq /> },

  { path: "contactus", element: <ContactUs /> },
  { path: "sustainability", element: <Sustainability /> },
  { path: "wholesale", element: <WholeSale /> },

  // Additional Public Routes
  // { path: "/", element: <div /> },
];

export default routes;
