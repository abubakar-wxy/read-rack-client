import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { FaShoppingCart, FaStar, FaStarHalfAlt } from "react-icons/fa";

const TopSellingBooks = () => {
    const [popularBooks, setPopularBooks] = useState([]);
    const [loading, setLoading] = useState(true); // Fixed incorrect destructuring

    useEffect(() => {
        fetch("https://read-rac-server.vercel.app/bestSellingBooks")
            .then((res) => res.json())
            .then((data) => {
                setPopularBooks(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Failed to load popular books", error);
                setLoading(false);
            });
    }, []);

    const settings = {
        className: "center",
        centerMode: true,
        infinite: true,
        centerPadding: "60px",
        slidesToShow: 3,
        speed: 500,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                },
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 1,
                },
            },
        ],
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 100 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut",
            },
        },
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[200px]">
                <span className="loading loading-bars loading-lg text-indigo-600"></span>
            </div>
        );
    }

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                    Top Selling Books
                </h2>
                <Slider {...settings}>
                    {popularBooks.map((book, index) => (
                        <motion.div
                            key={book.id}
                            className="p-4"
                            variants={cardVariants}
                            initial="hidden"
                            whileInView="visible"
                        >
                            <div className="bg-white rounded-xl p-4 relative border border-gray-200 shadow">
                                {book.isHot && (
                                    <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs px-2 py-1 rounded">
                                        Hot
                                    </span>
                                )}
                                {book.discount && (
                                    <span className="absolute top-3 left-12 bg-teal-700 text-white text-xs px-2 py-1 rounded">
                                        {book.discount}
                                    </span>
                                )}
                                <img
                                    src={book.image}
                                    alt={book.title}
                                    className="h-60 object-cover rounded mb-4 mx-auto border border-gray-200 shadow"
                                />
                                <p className="text-sm text-gray-500">
                                    Design Low Book
                                </p>
                                <h3 className="text-lg font-semibold">
                                    {book.title}
                                </h3>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-orange-600 font-semibold">
                                        ${book.price.toFixed(2)}
                                    </span>
                                    <span className="line-through text-gray-400 text-sm">
                                        ${book.originalPrice.toFixed(2)}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 mt-2">
                                    <img
                                        src={`https://ui-avatars.com/api/?name=${book.author}&background=random&size=32`}
                                        alt={book.author}
                                        className="w-6 h-6 rounded-full"
                                    />
                                    <span className="text-sm text-gray-600">
                                        (Author) {book.author}
                                    </span>
                                </div>
                                <div className="flex gap-1 text-yellow-500 mt-1">
                                    {Array.from(
                                        { length: Math.floor(book.rating) },
                                        (_, i) => (
                                            <FaStar key={i} />
                                        )
                                    )}
                                    {book.rating % 1 !== 0 && <FaStarHalfAlt />}
                                </div>
                                <button className="cursor-pointer mt-4 flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-blue-100 text-blue-700 font-semibold">
                                    <FaShoppingCart /> Add To Cart
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </Slider>
            </div>
        </section>
    );
};

export default TopSellingBooks;
