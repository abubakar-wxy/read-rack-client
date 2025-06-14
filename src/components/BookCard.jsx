import React from "react";
import { Link } from "react-router";

const BookCard = ({ book }) => {
    const {
        _id,
        book_title,
        cover_photo,
        book_author,
        total_page,
        reading_status,
        book_category,
        upvote,
    } = book;

    return (
        <div className="p-5 mx-4 sm:mx-5 md:mx-10 border border-gray-200 shadow rounded-2xl flex flex-col gap-6 items-center">
            <div className="w-full">
                <img
                    src={cover_photo}
                    alt={book_title}
                    className="h-64 object-cover rounded-xl mx-auto border border-gray-200 shadow"
                />
            </div>

            <div className="text-gray-700 w-full text-left space-y-2">
                <div className="flex flex-wrap gap-2 text-sm">
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-2xl">
                        {reading_status}
                    </span>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-2xl">
                        {book_category}
                    </span>
                    <span className="px-3 py-1 bg-pink-100 text-pink-600 rounded-2xl">
                        Pages: {total_page}
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-2xl">
                        Upvotes: {upvote}
                    </span>
                </div>

                <h3 className="text-xl font-bold text-black">{book_title}</h3>
                <p className="text-sm">
                    by <span className="font-semibold">{book_author}</span>
                </p>

                <Link to={`/books/${_id}`}>
                    <button className="border border-blue-300 px-10 py-1 mt-3 rounded-2xl font-medium text-blue-600 hover:bg-blue-50 transition">
                        View Details
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default BookCard;
