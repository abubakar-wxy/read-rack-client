import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import { FaBook } from "react-icons/fa";

const MyBooks = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:3000/myPostedBooks/${user.email}`)
            .then((res) => res.json())
            .then((data) => {
                setBooks(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching books:", error);
                setLoading(false);
            });
    }, [user.email]);

    const handleDelete = (bookId) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You want to delete this book!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:3000/books/${bookId}`, {
                    method: "DELETE",
                })
                    .then((res) => res.json())
                    .then((data) => {
                        if (data.deletedCount > 0) {
                            setBooks((prev) =>
                                prev.filter((book) => book._id !== bookId)
                            );
                            Swal.fire(
                                "Deleted!",
                                "Book has been removed.",
                                "success"
                            );
                        }
                    });
            }
        });
    };

    const handleEdit = (bookId) => {
        navigate(`/dashboard/edit-book/${bookId}`);
    };

    const handleView = (bookId) => {
        navigate(`/books/${bookId}`);
    };

    if (loading) {
        return (
            <div className="text-center my-20">
                <span className="loading loading-bars loading-xl"></span>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto my-20 p-6 shadow rounded bg-white mt-35">
            <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <FaBook />
                My Books
            </h1>
            {books.length === 0 ? (
                <p className="text-gray-500">
                    You haven’t added any books yet.
                </p>
            ) : (
                <div className="overflow-x-auto rounded-lg shadow-md">
                    <table className="min-w-full bg-white text-sm text-left">
                        <thead>
                            <tr className="bg-gradient-to-r from-purple-100 to-indigo-100 text-indigo-700 font-semibold">
                                <th className="py-4 px-5">Title</th>
                                <th className="py-4 px-5">Author</th>
                                <th className="py-4 px-5">Category</th>
                                <th className="py-4 px-5">Progress</th>
                                <th className="py-4 px-5 text-center">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {books.map((book, index) => (
                                <tr
                                    key={book._id}
                                    className={`transition-all duration-200 ${
                                        index % 2 === 0
                                            ? "bg-white"
                                            : "bg-gray-50"
                                    } hover:bg-indigo-50`}
                                >
                                    <td className="py-3 px-5">
                                        {book.book_title}
                                    </td>
                                    <td className="py-3 px-5">
                                        {book.book_author}
                                    </td>
                                    <td className="py-3 px-5">
                                        {book.book_category}
                                    </td>
                                    <td className="py-3 px-5">
                                        <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-indigo-100 text-indigo-700">
                                            {book.reading_status ||
                                                "Not started"}
                                        </span>
                                    </td>
                                    <td className="py-3 px-5 text-center space-x-2">
                                        <button
                                            onClick={() => handleView(book._id)}
                                            className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded-md transition duration-200"
                                        >
                                            View
                                        </button>
                                        <button
                                            onClick={() => handleEdit(book._id)}
                                            className="bg-yellow-400 hover:bg-yellow-500 text-white py-1 px-3 rounded-md transition duration-200"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() =>
                                                handleDelete(book._id)
                                            }
                                            className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded-md transition duration-200"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default MyBooks;
