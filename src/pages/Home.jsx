import React from "react";
import Banner from "../components/Banner";
import PopularBooks from "../components/PopularBooks";
import FeaturedCategories from "../components/FeaturedCategories";

const Home = () => {
    return (
        <div>
            <Banner />
            <PopularBooks />
            <FeaturedCategories/>
        </div>
    );
};

export default Home;
