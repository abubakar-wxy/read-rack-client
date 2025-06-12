import React from "react";
import ScrollToTop from "../components/ScrollToTop";
import NavBar from "../components/NavBar";
import { Outlet } from "react-router";

const MainLayout = () => {
    return (
        <div>
            <ScrollToTop />
            <header>
                <NavBar />
            </header>
            <main>
                <Outlet />
            </main>
            <footer>
                {/* <Footer /> */}
            </footer>
        </div>
    );
};

export default MainLayout;
