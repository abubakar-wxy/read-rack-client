import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Registration from "../pages/Registration";
import PublicRoute from "./PublicRoute";
import PageNotFound from "../pages/PageNotFound";
import AddBooks from "../pages/AddBooks";
import PrivateRoute from "./PrivateRoute";
import MyBooks from "../pages/MyBooks";
import MyProfile from "../pages/MyProfile";
import BookShelf from "../pages/BookShelf";
import BookDetails from "../components/BookDetails";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
            {
                path: "/home",
                element: <Home />,
            },
            {
                path: "/registration",
                element: (
                    <PublicRoute>
                        <Registration />
                    </PublicRoute>
                ),
            },
            {
                path: "/login",
                element: (
                    <PublicRoute>
                        <Login />
                    </PublicRoute>
                ),
            },
            {
                path: "/add-book",
                element: (
                    <PrivateRoute>
                        <AddBooks />
                    </PrivateRoute>
                ),
            },
            {
                path: "/my-books",
                element: (
                    <PrivateRoute>
                        <MyBooks />
                    </PrivateRoute>
                ),
            },
            {
                path: "/profile",
                element: (
                    <PrivateRoute>
                        <MyProfile />
                    </PrivateRoute>
                ),
            },
            {
                path: "/bookshelf",
                element: <BookShelf />
            },
            {
                path: "/books/:id",
                element: <BookDetails />
            },
        ],
    },
    {
        path: "*",
        element: <PageNotFound />,
    },
]);
