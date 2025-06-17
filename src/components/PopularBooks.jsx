import React, { useEffect, useState } from "react";
import BookCard from "./BookCard";
import { FaBook } from "react-icons/fa";

const PopularBooks = () => {
    const [popularBooks, setPopularBooks] = useState([]);
    const { loading, setLoading } = useState(true);

    useEffect(() => {
        fetch("https://read-rac-server.vercel.app/popularBooks")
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

    return (
        <div className="my-25 px-4">
            <h2 className="text-3xl font-bold mb-6">
                <span className="flex items-center justify-center gap-3">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-2xl flex items-center gap-3">
                        <FaBook />
                        Popular
                    </span>
                    Books
                </span>
            </h2>
            {loading ? (
                <div className="text-center my-20">
                    <span className="loading loading-bars loading-lg"></span>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 container mx-auto">
                    {popularBooks.map((book) => (
                        <BookCard book={book} key={book._id} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default PopularBooks;
