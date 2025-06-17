import React, { use } from "react";
import AuthProvider from "../contexts/AuthProvider";
import { Navigate, useLocation } from "react-router";
import Loading from "../components/Loading";
import useAuth from "../hooks/useAuth";

const PrivateRoute = ({ children }) => {
    const { user, loading } = useAuth(AuthProvider);
    const location = useLocation();

    if (loading) {
        return <Loading />;
    }

    if (user && user?.email) {
        return children;
    } else {
        return <Navigate state={location.pathname} to="/login"></Navigate>;
    }
};

export default PrivateRoute;
