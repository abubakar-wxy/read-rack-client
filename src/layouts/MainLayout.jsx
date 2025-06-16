import React, { Suspense } from "react";
import ScrollToTop from "../components/ScrollToTop";
import NavBar from "../components/NavBar";
import { Outlet } from "react-router";
import Footer from "../components/Footer";

const MainLayout = () => {
    return (
        <div>
            <ScrollToTop />
            <header>
                <NavBar />
            </header>
            <main>
                <Suspense
                    fallback={
                        <div className="flex justify-center items-center min-h-[200px]">
                            <span className="loading loading-bars loading-lg text-indigo-600"></span>
                        </div>
                    }
                >
                    <Outlet />
                </Suspense>
            </main>
            <footer>
                <Footer />
            </footer>
        </div>
    );
};

export default MainLayout;
