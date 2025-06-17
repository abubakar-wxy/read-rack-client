import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "https://read-rac-server.vercel.app",
});

export default axiosInstance;
