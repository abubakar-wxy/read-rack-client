import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { FaBook, FaBookOpen, FaMagic } from "react-icons/fa";
import { MdCategory } from "react-icons/md";

const categories = [
    {
        name: "Fiction",
        description: "Explore imaginative and creative storytelling.",
        icon: <FaBookOpen className="text-blue-500 text-3xl" />,
        slug: "Fiction",
    },
    {
        name: "Non-Fiction",
        description: "Discover real-world knowledge and insights.",
        icon: <FaBook className="text-green-500 text-3xl" />,
        slug: "Non-Fiction",
    },
    {
        name: "Fantasy",
        description: "Dive into magical worlds and epic adventures.",
        icon: <FaMagic className="text-purple-500 text-3xl" />,
        slug: "Fantasy",
    },
];

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.2,
            duration: 0.6,
            ease: "easeOut",
        },
    }),
};

const FeaturedCategories = () => {
    return (
        <motion.section
            className="my-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
        >
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 text-center">
                    <span className="flex items-center justify-center gap-3">
                        <span className="flex items-center gap-3">
                            <MdCategory />
                            Featured
                        </span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-2xl">
                            Categories
                        </span>
                    </span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {categories.map((cat, i) => (
                        <motion.div
                            key={cat.name}
                            variants={cardVariants}
                            custom={i}
                            className="p-6 bg-white border border-gray-200 shadow rounded-full text-center hover:shadow-md transition-all cursor-pointer"
                        >
                            <Link to={`/books/category/${cat.slug}`}>
                                <div className="mb-4 inline-block mx-auto">
                                    {cat.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                    {cat.name}
                                </h3>
                                <p className="text-gray-600 text-sm">
                                    {cat.description}
                                </p>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
};

export default FeaturedCategories;
