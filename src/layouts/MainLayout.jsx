import React from "react";
import ScrollToTop from "../components/ScrollToTop";
import NavBar from "../components/NavBar";

const MainLayout = () => {
    return (
        <div>
            <ScrollToTop />
            <header>
                <NavBar />
            </header>
        </div>
    );
};

export default MainLayout;
