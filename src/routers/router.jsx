import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/home/Home";
import Login from "../components/Login";
import Register from "../components/Register";
import Cart from "../pages/Cart";
import SingleBook from "../pages/home/SingleBook";
import PrivateRout from "./PrivteRoute";
import Order from "../pages/Order";
import Borrow from "../pages/Borrow";
import BorrowManagement from "../pages/BorrowManagement";
import AdminRoute from "./AdminRoute";
import AdminLogin from "../components/AdminLogin";
import Dashboard from "../pages/Dashboard";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/books/:id",
        element: <SingleBook />,
      },
      {
        path: "/order",
        element: (
          <PrivateRout>
            <Order />
          </PrivateRout>
        ),
      },
      {
        path: "/borrow",
        element: <Borrow />,
      },
      {
        path: "/borrow-management",
        element: (
          <PrivateRout>
            <BorrowManagement />
          </PrivateRout>
        ),
      },
    ],
  },
  { path: "/admin", element: <AdminLogin /> },
  {
    path: "/dashboard",
    element: (
      <AdminRoute>
        <Dashboard />
      </AdminRoute>
    ),
  },
]);

export default router;
