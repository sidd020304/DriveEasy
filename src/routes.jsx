import { createBrowserRouter, Navigate } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Components/Home";
import Aboutus from "./Components/Aboutus";
import Cars from "./Components/Cars";
import Carsdetail from "./Components/Carsdetail";
import Checkout from "./Components/Checkout";
import Booking from "./Components/Booking";
import Login from "./Components/Login";
export default createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Navigate to="/home" replace /> },
      { path: "home", element: <Home /> },
      { path: "aboutus", element: <Aboutus /> },
      { path: "cars", element: <Cars /> },
      { path: "carsdetail", element: <Carsdetail /> },
      { path: "checkout", element: <Checkout /> },
      { path: "booking", element: <Booking /> },
      { path: "login", element: <Login /> },
      { path: "*", element: <Navigate to="/home" replace /> },
    ],
  },
]);
