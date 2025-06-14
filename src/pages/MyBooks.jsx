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
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white border border-gray-200 text-sm">
                        <thead>
                            <tr className="bg-gray-100 text-gray-700">
                                <th className="py-3 px-4 border">Title</th>
                                <th className="py-3 px-4 border">Author</th>
                                <th className="py-3 px-4 border">Category</th>
                                <th className="py-3 px-4 border">Progress</th>
                                <th className="py-3 px-4 border">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {books.map((book) => (
                                <tr
                                    key={book._id}
                                    className="border-b hover:bg-gray-50"
                                >
                                    <td className="py-2 px-4 border">
                                        {book.book_title}
                                    </td>
                                    <td className="py-2 px-4 border">
                                        {book.book_author}
                                    </td>
                                    <td className="py-2 px-4 border">
                                        {book.book_category}
                                    </td>
                                    <td className="py-2 px-4 border">
                                        {book.reading_status || "Not started"}
                                    </td>
                                    <td className="py-2 px-4 border text-center space-x-2">
                                        <button
                                            onClick={() => handleView(book._id)}
                                            className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-2 rounded"
                                        >
                                            View
                                        </button>
                                        <button
                                            onClick={() => handleEdit(book._id)}
                                            className="bg-yellow-400 hover:bg-yellow-500 text-white py-1 px-2 rounded"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() =>
                                                handleDelete(book._id)
                                            }
                                            className="bg-red-500 hover:bg-red-600 text-white py-1 px-2 rounded"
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
