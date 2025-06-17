import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { FaBook } from "react-icons/fa";
import axios from "axios";
import UpdateBookModal from "../components/UpdateBookModal";
import AuthProvider from "../contexts/AuthProvider";
import useAuth from "../hooks/useAuth";

const MyBooks = () => {
    const { user } = useAuth(AuthProvider);
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedBook, setSelectedBook] = useState(null);
    const [formData, setFormData] = useState({
        book_title: "",
        cover_photo: "",
        total_page: "",
        book_author: "",
        user_email: "",
        user_name: "",
        book_category: "Fiction",
        reading_status: "Read",
        book_overview: "",
        upvote: 0,
    });

    // Fetch books posted by the current user
    const fetchMyBooks = () => {
        fetch(
            `https://read-rac-server.vercel.app/myPostedBooks/${user.email}`,
            {
                headers: {
                    authorization: `Bearer ${user?.accessToken}`,
                },
            }
        )
            .then((res) => res.json())
            .then((data) => {
                setBooks(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching books:", error);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchMyBooks();
    }, [user.email]);

    // Delete a book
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
                fetch(`https://read-rac-server.vercel.app/books/${bookId}`, {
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

    // Open modal with selected book data
    const handleEdit = (book) => {
        setSelectedBook(book);
        setFormData({
            book_title: book.book_title,
            cover_photo: book.cover_photo,
            total_page: book.total_page,
            book_author: book.book_author,
            user_email: book.user_email,
            user_name: book.user_name,
            book_category: book.book_category,
            reading_status: book.reading_status,
            book_overview: book.book_overview,
            upvote: book.upvote,
        });
        document.getElementById("update_book_modal").showModal();
    };

    // Input change handler for modal form
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Submit modal update
    const handleSubmit = (e) => {
        e.preventDefault();
        axios
            .patch(
                `https://read-rac-server.vercel.app/books/${selectedBook._id}`,
                formData
            )
            .then((res) => {
                if (res.data.modifiedCount > 0) {
                    Swal.fire("Updated!", "Book has been updated.", "success");
                    fetchMyBooks();
                    handleModalClose();
                } else {
                    Swal.fire("No Changes", "Nothing was updated.", "info");
                    handleModalClose();
                }
            })
            .catch((error) => {
                console.error("Update error:", error);
                Swal.fire("Error", "Failed to update book", "error");
                handleModalClose();
            });
    };

    // close the modal after editing
    const handleModalClose = () => {
        setSelectedBook(null);
        document.getElementById("update_book_modal").close();
    };

    if (loading) {
        return (
            <div className="text-center my-20">
                <span className="loading loading-bars loading-xl"></span>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto my-20 p-6 shadow rounded bg-white">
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
                                            onClick={() => handleEdit(book)}
                                            className="bg-yellow-400 hover:bg-yellow-500 text-white py-1 px-3 rounded-md transition duration-200 cursor-pointer"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() =>
                                                handleDelete(book._id)
                                            }
                                            className="bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded-md transition duration-200 cursor-pointer"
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
            <UpdateBookModal
                formData={formData}
                handleInputChange={handleInputChange}
                handleSubmit={handleSubmit}
                handleModalClose={handleModalClose}
            />
        </div>
    );
};

export default MyBooks;
