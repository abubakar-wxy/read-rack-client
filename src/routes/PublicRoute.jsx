import { use } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Navigate, useLocation } from "react-router";
import Loading from "../components/Loading";


const PublicRoute = ({ children }) => {
    const { user, loading } = use(AuthContext);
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
