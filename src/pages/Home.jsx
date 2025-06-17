import React from "react";
import Banner from "../components/Banner";
import PopularBooks from "../components/PopularBooks";
import FeaturedCategories from "../components/FeaturedCategories";
import FeaturedAuthor from "../components/FeaturedAuthor";
import TopSellingBooks from "../components/TopSellingBooks";

const Home = () => {
    return (
        <div>
            <Banner />
            <PopularBooks />
            <FeaturedCategories />
            <FeaturedAuthor />
            <TopSellingBooks/>
        </div>
    );
};

export default Home;
