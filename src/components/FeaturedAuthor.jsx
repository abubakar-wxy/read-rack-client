import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import useAuth from "../hooks/useAuth";
import { AuthContext } from "../contexts/AuthContext";

const FeaturedAuthor = () => {
    const [authors, setAuthors] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth(AuthContext);

    useEffect(() => {
        fetch("https://read-rac-server.vercel.app/author", {
            headers: {
                authorization: `Bearer ${user?.accessToken}`,
            },
        })
            .then((res) => res.json())
            .then((data) => {
                setAuthors(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching authors:", err);
                setLoading(false);
            });
    }, []);

    const sliderSettings = {
        dots: true,
        infinite: true,
        speed: 500,
        autoplay: true,
        autoplaySpeed: 3000,
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: { slidesToShow: 2 },
            },
            {
                breakpoint: 640,
                settings: { slidesToShow: 1 },
            },
        ],
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[200px]">
                <span className="loading loading-bars loading-lg text-indigo-600"></span>
            </div>
        );
    }

    return (
        <section className="py-20 bg-gradient-to-br from-indigo-50 to-white">
            <div className="max-w-6xl mx-auto px-4">
                <motion.h2
                    className="text-3xl font-bold text-indigo-700 mb-8 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true, amount: 0.2 }}
                >
                    Featured Authors of the Month
                </motion.h2>

                <Slider {...sliderSettings}>
                    {authors.map((author, idx) => (
                        <motion.div
                            key={idx}
                            className="px-2"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                        >
                            <div className="flex flex-col gap-4 items-center bg-white rounded-xl p-6 border border-gray-200 shadow">
                                <img
                                    src={author.photo}
                                    alt={author.name}
                                    className="w-32 h-32 rounded-full object-cover border-4 border-indigo-300"
                                />
                                <div className="text-center">
                                    <h3 className="text-xl font-semibold text-indigo-800">
                                        {author.name}
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-600 line-clamp-3">
                                        {author.bio}
                                    </p>

                                    <div className="mt-3">
                                        <h4 className="font-medium text-indigo-600 text-sm mb-1">
                                            Top Books:
                                        </h4>
                                        <ul className="list-disc list-inside text-gray-700 text-sm">
                                            {author.topBooks.map((book, i) => (
                                                <li key={i}>{book}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </Slider>
            </div>
        </section>
    );
};

export default FeaturedAuthor;
