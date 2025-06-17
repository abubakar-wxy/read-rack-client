import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { FaBook } from "react-icons/fa";
import { AiFillLike } from "react-icons/ai";
import Loading from "../components/Loading";

const BookShelf = () => {
    const [books, setBooks] = useState([]);
    const { loading, setLoading } = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("https://read-rac-server.vercel.app/books")
            .then((res) => res.json())
            .then((data) => {
                setBooks(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching books:", err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="my-25">
            <div className="max-w-6xl mx-auto py-10 px-4">
                <h1 className="flex items-center gap-2 text-3xl font-bold mb-8 text-center justify-center">
                    <FaBook />
                    Bookshelf
                </h1>
                {loading ? (
                    <>
                        <div className="flex justify-center items-center min-h-[50vh]">
                            <span className="loading loading-bars loading-xl"></span>
                        </div>
                    </>
                ) : (
                    <>
                        {books.length === 0 ? (
                            // <p className="text-center text-gray-500">
                            //     No books found.
                            // </p>
                            <div className="flex justify-center items-center min-h-[50vh]">
                                <span className="loading loading-bars loading-xl"></span>
                            </div>
                        ) : (
                            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                                {books.map((book) => (
                                    <div
                                        key={book._id}
                                        onClick={() =>
                                            navigate(`/books/${book._id}`)
                                        }
                                        className="cursor-pointer rounded-xl shadow hover:shadow-lg transition p-4 border border-indigo-100 hover:border-indigo-400"
                                    >
                                        <img
                                            src={book.cover_photo}
                                            alt={book.book_title}
                                            className="h-48 object-cover rounded-md mb-3 mx-auto border border-gray-200 shadow"
                                        />
                                        <h2 className="text-lg font-semibold text-indigo-700">
                                            {book.book_title}
                                        </h2>
                                        <p className="text-sm text-gray-600">
                                            By {book.book_author}
                                        </p>
                                        <p className="text-xs text-white inline-block mt-2 px-2 py-1 rounded bg-indigo-400">
                                            {book.book_category}
                                        </p>
                                        <p className="mt-2 text-sm text-gray-500 flex gap-1 items-center">
                                            <AiFillLike size={16} />
                                            Upvotes: {book.upvote || 0}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default BookShelf;
