import React from "react";
import { Link } from "react-router";
import img from "../assets/errorImg.png";

const PageNotFound = () => {
    return (
        <div>
            <div className="text-center py-20">
                <div className="">
                    <img
                        className="lg:w-200 mx-auto"
                        src={img}
                        alt="page not found image"
                    />
                </div>
                <Link
                    to="/home"
                    className="mt-16 inline-block bg-blue-500 text-white px-4 py-2 rounded font-bold"
                >
                    Go Back Home
                </Link>
            </div>
        </div>
    );
};

export default PageNotFound;
