// routesConfig.js
import { ReactNode } from "react";
import { lazy, Suspense } from "react";
import { Navigate } from "react-router-dom";

import Home from "./pages/PublicPages/Home/Home";
import Register from "./components/Login/Register";
import Login from "./components/Login/Login";
import CartPage from "./components/Cartpage";
const About = lazy(() => import("./pages/PublicPages/About/About"));
const Product = lazy(() => import("./pages/PublicPages/Products/Product"));
const Blog = lazy(() => import("./pages/PublicPages/Blog/Blog"));
const BlogDetails = lazy(
  () => import("./pages/PublicPages/BlogDetails/BlogDetails")
);
const ProductDetails = lazy(
  () => import("./pages/PublicPages/ProductDetails/ProductDetails")
);
const Faq = lazy(() => import("./pages/PublicPages/Faq/Faq"));

const ContactUs = lazy(() => import("./pages/PublicPages/Contact/ContactUs"));
const Sustainability = lazy(
  () => import("./pages/PublicPages/Sustainability/Sustainability")
);
const WholeSale = lazy(() => import("./pages/PublicPages/WholeSale/Wholesale"));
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
  { path: "product", element: withSuspense(<Product />) },
  { path: "blog", element: withSuspense(<Blog />) },
  { path: "blog-detail/:id", element: withSuspense(<BlogDetails />) },
  { path: "product-detail/:id", element: withSuspense(<ProductDetails />) },
  { path: "faq", element: withSuspense(<Faq />) },
  { path: "contactus", element: withSuspense(<ContactUs />) },
  { path: "sustainability", element: withSuspense(<Sustainability />) },
  { path: "wholesale", element: withSuspense(<WholeSale />) },
  { path: "register", element: withSuspense(<Register />) },
  { path: "login", element: withSuspense(<Login />) },
  { path: "cart", element: withSuspense(<CartPage />) },
];

export default routes;
