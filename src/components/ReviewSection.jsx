import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import Swal from "sweetalert2";
import useAuth from "../hooks/useAuth";
import AuthProvider from "../contexts/AuthProvider";

const ReviewsSection = () => {
    const { user } = useAuth(AuthProvider);
    const { id: bookId } = useParams();
    const [reviews, setReviews] = useState([]);
    const [userReview, setUserReview] = useState("");
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    // Fetch reviews
    const fetchReviews = () => {
        fetch(`https://read-rac-server.vercel.app/reviews/${bookId}`)
            .then((res) => res.json())
            .then((data) => {
                setReviews(data);

                // Only set personal review if user is logged in
                if (user?.email) {
                    const myReview = data.find(
                        (r) => r.user_email === user.email
                    );
                    if (myReview) {
                        setUserReview(myReview.review_text);
                        setEditing(true);
                    } else {
                        setUserReview("");
                        setEditing(false);
                    }
                }

                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching reviews:", err);
                setLoading(false);
            });
    };

    useEffect(() => {
        if (bookId) {
            fetchReviews();
        }
    }, [bookId, user?.email]);

    // Submit review (add/edit)
    const handleSubmit = (e) => {
        e.preventDefault();

        const reviewData = {
            book_id: bookId,
            user_email: user?.email,
            user_name: user?.displayName,
            review_text: userReview,
        };

        fetch("https://read-rac-server.vercel.app/reviews", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(reviewData),
        })
            .then((res) => res.json())
            .then(() => {
                Swal.fire("Success", "Your review has been posted.", "success");
                fetchReviews();
            });
    };

    // Delete review
    const handleDelete = () => {
        fetch(
            `https://read-rac-server.vercel.app/reviews/${bookId}/${user?.email}`,
            {
                method: "DELETE",
            }
        )
            .then((res) => res.json())
            .then(() => {
                Swal.fire(
                    "Deleted",
                    "Your review has been deleted.",
                    "success"
                );
                setUserReview("");
                setEditing(false);
                fetchReviews();
            });
    };

    return (
        <div className="mt-10">
            <h2 className="text-xl font-semibold mb-4">💬 Reviews</h2>

            {loading ? (
                <span className="loading loading-dots loading-xs"></span>
            ) : (
                <>
                    <div className="space-y-4 mb-6">
                        {reviews.length === 0 ? (
                            <p className="text-gray-500">No reviews yet.</p>
                        ) : (
                            reviews.map((review, index) => (
                                <div
                                    key={index}
                                    className="p-4 border rounded-md shadow-sm"
                                >
                                    <p className="text-gray-800">
                                        {review.review_text}
                                    </p>
                                    <div className="text-sm text-gray-500 mt-1">
                                        - {review.user_name} (
                                        {review.user_email})
                                    </div>
                                </div>
                            ))
                        )}
                        {!user && (
                            <p className="mt-6 text-red-500 italic">
                                You cannot Post a "Review" before login.
                            </p>
                        )}
                    </div>

                    {user && (
                        <form onSubmit={handleSubmit} className="space-y-3">
                            <textarea
                                className="w-full border border-gray-300 p-2 rounded"
                                rows="4"
                                placeholder="Write your review..."
                                value={userReview}
                                onChange={(e) => setUserReview(e.target.value)}
                                required
                            />
                            <div className="flex gap-2">
                                <button
                                    type="submit"
                                    className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
                                >
                                    {editing ? "Update Review" : "Post Review"}
                                </button>
                                {editing && (
                                    <button
                                        type="button"
                                        onClick={handleDelete}
                                        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                                    >
                                        Delete Review
                                    </button>
                                )}
                            </div>
                        </form>
                    )}
                </>
            )}
        </div>
    );
};

export default ReviewsSection;
