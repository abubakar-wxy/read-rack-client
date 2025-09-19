import React, { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import Swal from "sweetalert2";
import ReviewsSection from "./ReviewSection";
import useAuth from "../hooks/useAuth";
import AuthProvider from "../contexts/AuthProvider";

const BookDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { user, loading } = useAuth(AuthProvider);
    const [upvote, setUpvote] = useState(0);
    const [book, setBook] = useState(null);

    const readingStages = ["Want-to-Read", "Reading", "Read"];
    
    useEffect(() => {
        fetch(`https://read-rac-server.vercel.app/books/${id}`, {
            headers: {
                authorization: `Bearer ${user?.accessToken}`,
            },
        })
            .then((res) => res.json())
            .then((data) => {
                setBook(data);
                setUpvote(data?.upvote || 0);
            })
            .catch((err) => {
                console.error("Error fetching book:", err);
                Swal.fire("Error", "Failed to load book details", "error");
            });
    }, [id]);

    const handleUpvote = () => {
        if (user && user?.email) {
            fetch(`https://read-rac-server.vercel.app/books/${id}/upvote`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    authorization: `Bearer ${user?.accessToken}`,
                },
                body: JSON.stringify({ userEmail: user?.email }),
            })
                .then((res) => {
                    if (!res.ok) {
                        return res.json().then((data) => {
                            throw new Error(data.error || "Failed to upvote");
                        });
                    }
                    return res.json();
                })
                .then(() => {
                    setUpvote((prev) => prev + 1); // update UI instantly
                    Swal.fire(
                        "Upvote Done",
                        "Your Upgrade 1 Upvote",
                        "success"
                    );
                })
                .catch((error) => {
                    console.error("Upvote error:", error.message);
                    Swal.fire("Error", error.message, "error");
                });
        } else {
            Swal.fire({
                icon: "warning",
                title: "Login Required",
                text: "You must be logged in to upvote a book.",
                confirmButtonText: "Go to Login",
            }).then((result) => {
                if (result.isConfirmed) {
                    navigate("/login");
                }
            });
        }
    };

    // this function will update the reading status
    const handleStatusUpdate = () => {
        const currentIndex = readingStages.indexOf(book.reading_status);
        const nextStatus = readingStages[currentIndex + 1];
        if (!nextStatus) return;

        const updatedBookData = {
            book_title: book.book_title,
            cover_photo: book.cover_photo,
            total_page: book.total_page,
            book_author: book.book_author,
            book_category: book.book_category,
            reading_status: nextStatus,
            book_overview: book.book_overview,
        };

        fetch(`https://read-rac-server.vercel.app/books/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                authorization: `Bearer ${user?.accessToken}`,
            },
            body: JSON.stringify(updatedBookData),
        })
            .then((res) => res.json())
            .then(() => {
                setBook((prev) => ({ ...prev, reading_status: nextStatus }));
                Swal.fire(
                    "Updated",
                    `Reading status updated to "${nextStatus}"`,
                    "success"
                );
            })
            .catch((err) => {
                console.error("Failed to update status:", err);
                Swal.fire("Error", "Failed to update reading status", "error");
            });
    };

    if (loading || !book) {
        return (
            <div className="text-center my-20">
                <span className="loading loading-bars loading-lg"></span>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-6 my-12 bg-white shadow rounded-lg mt-25">
            <div className="flex flex-col md:flex-row gap-6">
                <img
                    src={book.cover_photo}
                    alt={book.book_title}
                    className="w-full md:w-1/3 rounded shadow-md"
                />
                <div className="flex-1 space-y-3">
                    <h2 className="text-2xl font-bold">{book.book_title}</h2>
                    <p>
                        <strong>Author:</strong> {book.book_author}
                    </p>
                    <p>
                        <strong>Category:</strong> {book.book_category}
                    </p>
                    <p>
                        <strong>Total Pages:</strong> {book.total_page}
                    </p>
                    <p>
                        <strong>Reading Status:</strong> {book.reading_status}
                    </p>
                    <p>
                        <strong>Overview:</strong> {book.book_overview}
                    </p>
                    <div className="mt-4 border-t pt-3">
                        <p className="text-sm text-gray-600">
                            <strong>Posted By:</strong> {book.user_name} (
                            {book.user_email})
                        </p>
                    </div>
                </div>
            </div>

            {/* Reading Tracker */}
            <div className="mt-8">
                <h4 className="font-semibold text-indigo-600 mb-2">
                    Reading Progress:
                </h4>
                <div className="flex items-center gap-4">
                    {readingStages.map((stage, i) => (
                        <span
                            key={i}
                            className={`px-4 py-1 rounded-full border ${
                                book.reading_status === stage
                                    ? "bg-indigo-600 text-white"
                                    : "bg-gray-100 text-gray-600"
                            }`}
                        >
                            {stage}
                        </span>
                    ))}
                </div>

                {user?.email === book.user_email &&
                    book.reading_status !== "Read" && (
                        <button
                            onClick={handleStatusUpdate}
                            className="mt-4 bg-indigo-500 hover:bg-indigo-600 text-white py-2 px-4 rounded transition"
                        >
                            Mark as{" "}
                            {
                                readingStages[
                                    readingStages.indexOf(book.reading_status) +
                                        1
                                ]
                            }
                        </button>
                    )}
            </div>

            {/* 🔼 Upvote Button */}
            {user?.email !== book?.user_email && (
                <button
                    onClick={handleUpvote}
                    className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-md transition"
                >
                    🔼 Upvote ({upvote})
                </button>
            )}
            {user?.email === book?.user_email && (
                <p className="mt-6 text-gray-500 italic">
                    You cannot upvote your own book.
                </p>
            )}

            {/* 💬 Reviews Section */}
            <ReviewsSection />
        </div>
    );
};

export default BookDetails;
