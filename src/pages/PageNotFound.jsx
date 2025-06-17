import React from "react";
import { Link } from "react-router";
// import img from "../assets/errorImg.png";
import pageNotFound from "../assets/notfoundPage404.json";
import Lottie from "lottie-react";

const PageNotFound = () => {
    return (
        <div>
            <div className="text-center py-20">
                <div className="">
                    <Lottie
                        className="w-250 mx-auto mt-0 mb-0"
                        animationData={pageNotFound}
                        loop={true}
                    ></Lottie>
                </div>
                <Link
                    to="/home"
                    className="inline-block bg-[#8550FB] text-white px-4 py-2 rounded font-bold"
                >
                    Go Back Home
                </Link>
            </div>
        </div>
    );
};

export default PageNotFound;
