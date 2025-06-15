import React from "react";

const UpdateBookModal = ({
    formData,
    handleInputChange,
    handleSubmit,
    handleModalClose,
}) => {
    return (
        <dialog id="update_book_modal" className="modal">
            <div className="modal-box max-w-2xl">
                <h3 className="font-bold text-lg mb-4">Update Book</h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Book Title */}
                    <div>
                        <label className="block text-sm font-medium">
                            Book Title
                        </label>
                        <input
                            type="text"
                            name="book_title"
                            value={formData.book_title}
                            onChange={handleInputChange}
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
                            value={formData.cover_photo}
                            onChange={handleInputChange}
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
                            value={formData.total_page}
                            onChange={handleInputChange}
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
                            value={formData.book_author}
                            onChange={handleInputChange}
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
                            value={formData.book_category}
                            onChange={handleInputChange}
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
                            value={formData.reading_status}
                            onChange={handleInputChange}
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
                            value={formData.book_overview}
                            onChange={handleInputChange}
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
                                value={formData.user_name}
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
                                value={formData.user_email}
                                readOnly
                                className="input input-bordered w-full bg-gray-100"
                            />
                        </div>
                    </div>

                    {/* Upvotes (Read-only) */}
                    <div>
                        <label className="block text-sm font-medium">
                            Upvotes
                        </label>
                        <input
                            type="number"
                            value={formData.upvote}
                            readOnly
                            className="input input-bordered w-full bg-gray-100"
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            className="btn btn-sm"
                            onClick={handleModalClose}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary btn-sm"
                        >
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </dialog>
    );
};

export default UpdateBookModal;
