import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../App";
import About from "../pages/About";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";
import Home from "../pages/Home";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Portfolio from "@/pages/Portfolio";
import Blogs from "@/pages/Blogs";
import Bookings from "@/pages/Bookings";
import Reviews from "@/pages/Reviews";
import DashboardLayout from "@/Layout/dashboard/DashboardLayout";
import Overview from "@/pages/dashboard/Overview";
import DashboardBookings from "@/pages/dashboard/DashboardBookings";
import Messages from "@/pages/dashboard/Messages";
import DashboardReviews from "@/pages/dashboard/DashboardReviews";
import Content from "@/pages/dashboard/Content";
import Settings from "@/pages/dashboard/Settings";
import ProtectRoute from "@/Layout/ProtectRoute";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/portfolio",
        element: <Portfolio />,
      },
      {
        path: "/blogs",
        element: <Blogs />,
      },
      {
        path: "/bookings",
        element: <Bookings />
      },
      {
        path: "/reviews",
        element: <Reviews />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },

    ],
  },
  {
    path: "/dashboard",
    element: <ProtectRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="overview" replace />,
          },
          {
            path: "overview",
            element: <Overview />
          },
          {
            path: "bookings",
            element: <DashboardBookings />
          },
          {
            path: "messages",
            element: <Messages />
          },
          {
            path: "reviews",
            element: <DashboardReviews />
          },
          {
            path: "content",
            element: <Content />
          },
          {
            path: "settings",
            element: <Settings />
          }
        ]
      }
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default routes;
