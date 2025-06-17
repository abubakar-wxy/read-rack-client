import { use } from "react";
import { Navigate, useLocation } from "react-router";
import Loading from "../components/Loading";
import AuthProvider from "../contexts/AuthProvider";
import useAuth from "../hooks/useAuth";

const PublicRoute = ({ children }) => {
    const { user, loading } = useAuth(AuthProvider);
    const location = useLocation();

    if (loading) {
        return <Loading />;
    }

    if (user && user.email) {
        // If logged in, redirect to home (or your preferred page)
        return <Navigate to="/home" state={{ from: location }} replace />;
    }

    // If not logged in, allow access to public page
    return children;
};

export default PublicRoute;
