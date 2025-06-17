import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { FaBook } from "react-icons/fa";
import { AiFillLike } from "react-icons/ai";
import useAuth from "../hooks/useAuth";
import AuthProvider from "../contexts/AuthProvider";

const BookShelf = () => {
    const [books, setBooks] = useState([]);
    const [filteredBooks, setFilteredBooks] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const { user } = useAuth(AuthProvider);
    const { loading, setLoading } = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("https://read-rac-server.vercel.app/books", {
            headers: {
                authorization: `Bearer ${user?.accessToken}`,
            },
        })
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

    // Filter books when searchText or statusFilter changes
    useEffect(() => {
        let filtered = [...books];

        if (searchText) {
            filtered = filtered.filter(
                (book) =>
                    book.book_title
                        .toLowerCase()
                        .includes(searchText.toLowerCase()) ||
                    book.book_author
                        .toLowerCase()
                        .includes(searchText.toLowerCase())
            );
        }

        if (statusFilter !== "All") {
            filtered = filtered.filter(
                (book) => book.reading_status === statusFilter
            );
        }

        setFilteredBooks(filtered);
    }, [searchText, statusFilter, books]);

    return (
        <div className="my-25">
            <div className="max-w-6xl mx-auto py-10 px-4">
                <h1 className="flex items-center gap-2 text-3xl font-bold mb-8 text-center justify-center">
                    <FaBook />
                    Bookshelf
                </h1>

                {/* 🔍 Search and Filter */}
                <div className="flex flex-col md:flex-row gap-4 mb-8 justify-center items-center">
                    <input
                        type="text"
                        placeholder="Search by title or author"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-md w-full md:w-1/2"
                    />
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-md w-full md:w-1/4"
                    >
                        <option value="All">All Status</option>
                        <option value="Read">Read</option>
                        <option value="Reading">Reading</option>
                        <option value="Want-to-Read">Want to Read</option>
                    </select>
                </div>

                {loading ? (
                    <>
                        <div className="flex justify-center items-center min-h-[50vh]">
                            <span className="loading loading-bars loading-xl"></span>
                        </div>
                    </>
                ) : (
                    <>
                        {filteredBooks.length === 0 ? (
                            <p className="text-center text-gray-500">
                                No books found.
                            </p>
                        ) : (
                            // <div className="flex justify-center items-center min-h-[50vh]">
                            //     <span className="loading loading-bars loading-xl"></span>
                            // </div>
                            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                                {filteredBooks.map((book) => (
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
