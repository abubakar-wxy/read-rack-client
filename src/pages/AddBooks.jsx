import React, { useState } from "react";
import AuthProvider from "../contexts/AuthProvider";
import Swal from "sweetalert2";
import useAuth from "../hooks/useAuth";

const AddBooks = () => {
    const { user } = useAuth(AuthProvider);
    const initialBookState = {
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
    };
    const [book, setBook] = useState(initialBookState);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBook({ ...book, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newBook = {
            ...book,
            user_email: user?.email || "",
            user_name: user?.displayName || "",
            upvote: 0,
            total_page: parseInt(book.total_page),
        };

        console.log(newBook);

        // Example API submission
        fetch("https://read-rac-server.vercel.app/addNewBooks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                authorization: `Bearer ${user?.accessToken}`,
            },
            body: JSON.stringify(newBook),
        })
            .then((res) => res.json())
            .then((data) => {
                if (data?.insertedId) {
                    Swal.fire({
                        icon: "success",
                        text: `Your task is posted`,
                    });
                    setBook(initialBookState); // reset the form
                }
            })
            .catch((error) => {
                console.error("Error adding book:", error);
            });
    };

    return (
        <div className="flex justify-center items-center min-h-screen p-4 bg-gray-50 pt-30 pb-20">
            <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-2xl">
                <h2 className="text-2xl font-semibold mb-4 text-center">
                    Add a New Book
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Book Title */}
                    <div>
                        <label className="block text-sm font-medium">
                            Book Title
                        </label>
                        <input
                            type="text"
                            name="book_title"
                            value={book.book_title}
                            placeholder="Book Title"
                            onChange={handleChange}
                            className="input input-bordered w-full"
                            required
                        />
                    </div>

                    {/* Cover Photo */}
                    <div>
                        <label className="block text-sm font-medium">
                            Cover Photo URL
                        </label>
                        <input
                            type="text"
                            name="cover_photo"
                            value={book.cover_photo}
                            placeholder="URL"
                            onChange={handleChange}
                            className="input input-bordered w-full"
                            required
                        />
                    </div>

                    {/* Total Pages */}
                    <div>
                        <label className="block text-sm font-medium">
                            Total Pages
                        </label>
                        <input
                            type="number"
                            name="total_page"
                            value={book.total_page}
                            placeholder="Total Pages"
                            onChange={handleChange}
                            className="input input-bordered w-full"
                            required
                        />
                    </div>

                    {/* Author */}
                    <div>
                        <label className="block text-sm font-medium">
                            Author
                        </label>
                        <input
                            type="text"
                            name="book_author"
                            value={book.book_author}
                            placeholder="Author Name"
                            onChange={handleChange}
                            className="input input-bordered w-full"
                            required
                        />
                    </div>

                    {/* Category Dropdown */}
                    <div>
                        <label className="block text-sm font-medium">
                            Book Category
                        </label>
                        <select
                            name="book_category"
                            value={book.book_category}
                            onChange={handleChange}
                            className="input input-bordered w-full"
                            required
                        >
                            <option value="Fiction">Fiction</option>
                            <option value="Non-Fiction">Non-Fiction</option>
                            <option value="Fantasy">Fantasy</option>
                        </select>
                    </div>

                    {/* Reading Status Dropdown */}
                    <div>
                        <label className="block text-sm font-medium">
                            Reading Status
                        </label>
                        <select
                            name="reading_status"
                            value={book.reading_status}
                            onChange={handleChange}
                            className="input input-bordered w-full"
                            required
                        >
                            <option value="Read">Read</option>
                            <option value="Reading">Reading</option>
                            <option value="Want-to-Read">Want-to-Read</option>
                        </select>
                    </div>

                    {/* Overview */}
                    <div>
                        <label className="block text-sm font-medium">
                            Book Overview
                        </label>
                        <textarea
                            name="book_overview"
                            value={book.book_overview}
                            onChange={handleChange}
                            rows={4}
                            className="textarea textarea-bordered w-full"
                            required
                        ></textarea>
                    </div>

                    {/* Read Only Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium">
                                User Name
                            </label>
                            <input
                                type="text"
                                value={user?.displayName || ""}
                                readOnly
                                className="input input-bordered w-full bg-gray-100"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium">
                                User Email
                            </label>
                            <input
                                type="email"
                                value={user?.email || ""}
                                readOnly
                                className="input input-bordered w-full bg-gray-100"
                            />
                        </div>
                    </div>

                    {/* Upvotes (Read-only, initial 0) */}
                    <div>
                        <label className="block text-sm font-medium">
                            Upvotes
                        </label>
                        <input
                            type="number"
                            value={book.upvote}
                            readOnly
                            className="input input-bordered w-full bg-gray-100"
                        />
                    </div>

                    {/* Submit Button */}
                    <div>
                        <button
                            type="submit"
                            className="btn btn-primary w-full"
                        >
                            Add Book
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddBooks;
