import axios from "axios";
import React from "react";
import useAuth from "../hooks/useAuth";

const axiosInstance = axios.create({
    baseURL: "https://read-rac-server.vercel.app",
});

const useAxiosSecure = () => {
    const { user } = useAuth();
    axiosInstance.interceptors.request.use((config) => {
        config.headers.authorization = `Bearer ${user.accessToken}`;
        return config;
    });

    return axiosInstance;
};

export default useAxiosSecure;
