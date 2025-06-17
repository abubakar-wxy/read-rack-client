import React, { Suspense, useEffect, useState } from "react";
import ScrollToTop from "../components/ScrollToTop";
import NavBar from "../components/NavBar";
import { Outlet, useLocation } from "react-router";
import Footer from "../components/Footer";

const MainLayout = () => {
    const location = useLocation();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            setLoading(false);
        }, 100);

        return () => clearTimeout(timer);
    }, [location.pathname]);

    return (
        <div>
            <ScrollToTop />
            <header>
                <NavBar />
            </header>
            <main>
                {loading ? (
                    <div className="flex justify-center items-center min-h-[50vh]">
                        <span className="loading loading-bars loading-xl"></span>
                    </div>
                ) : (
                    <Outlet />
                )}
            </main>
            <footer>
                <Footer />
            </footer>
        </div>
    );
};

export default MainLayout;
