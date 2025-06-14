import React, { useEffect, useState } from "react";
import BookCard from "./BookCard";

const PopularBooks = () => {
    const [popularBooks, setPopularBooks] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3000/popularBooks")
            .then((res) => res.json())
            .then((data) => {
                setPopularBooks(data);
            })
            .catch((error) => {
                console.error("Failed to load popular books", error);
            });
    }, []);

    return (
        <div className="my-25 px-4">
            <h2 className="text-3xl font-bold mb-6 text-center">
                Popular Books
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 container mx-auto">
                {popularBooks.map((book) => (
                    <BookCard book={book} key={book._id} />
                ))}
            </div>
        </div>
    );
};

export default PopularBooks;
