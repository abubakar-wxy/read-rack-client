import React, { useEffect, useState } from "react";
import AuthProvider from "../contexts/AuthProvider";
import Swal from "sweetalert2";
import axiosInstance from "../api/axiosInstance";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import useAuth from "../hooks/useAuth";

const COLORS = [
    "#8884d8",
    "#82ca9d",
    "#ffc658",
    "#ff8042",
    "#8dd1e1",
    "#a4de6c",
];

const MyProfile = () => {
    document.title = "My Profile | Virtual Bookshelf";

    const { user, setUser, updateUser } = useAuth(AuthProvider);
    const [name, setName] = useState(user?.displayName || "");
    const [photo, setPhoto] = useState(user?.photoURL || "");
    const [books, setBooks] = useState([]);
    const [categoryData, setCategoryData] = useState([]);
    const isChanged =
        name.trim() !== (user?.displayName || "").trim() ||
        photo.trim() !== (user?.photoURL || "").trim();

    // Fetch user's books
    useEffect(() => {
        if (user?.email) {
            axiosInstance
                .get(`/myPostedBooks/${user.email}`, {
                    headers: {
                        authorization: `Bearer ${user?.accessToken}`,
                    },
                })
                .then((res) => {
                    setBooks(res.data);

                    // Calculate categories
                    const categoryMap = {};
                    res.data.forEach((book) => {
                        const category = book.book_category || "Uncategorized";
                        categoryMap[category] =
                            (categoryMap[category] || 0) + 1;
                    });

                    const chartData = Object.keys(categoryMap).map((key) => ({
                        name: key,
                        value: categoryMap[key],
                    }));

                    setCategoryData(chartData);
                })
                .catch((error) => {
                    console.error("Failed to fetch books:", error);
                });
        }
    }, [user]);

    // Profile update handler
    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await updateUser({
                displayName: name,
                photoURL: photo,
            });

            setUser({
                ...user,
                displayName: name,
                photoURL: photo,
            });

            Swal.fire({
                icon: "success",
                text: "Profile updated successfully!",
            });
        } catch (error) {
            console.error(error);
            Swal.fire({
                icon: "error",
                text: "Failed to update profile.",
            });
        }
    };

    return (
        <div className="max-w-6xl mx-auto mt-20 p-5 rounded-2xl mb-10">
            <h2 className="text-3xl font-bold mb-6 text-center">My Profile</h2>
            <div className="grid md:grid-cols-2 gap-6">
                {/* Left: Profile Info */}
                <div className="bg-white p-6 shadow rounded-xl">
                    <img
                        src={photo}
                        alt="Profile"
                        className="w-24 h-24 rounded-full mx-auto mb-4"
                    />
                    <p className="text-center font-medium mb-2">
                        Email: {user?.email}
                    </p>
                    <form onSubmit={handleUpdate} className="space-y-4">
                        <div>
                            <label className="block font-medium">Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full input input-bordered"
                            />
                        </div>
                        <div>
                            <label className="block font-medium">
                                Photo URL
                            </label>
                            <input
                                type="text"
                                value={photo}
                                onChange={(e) => setPhoto(e.target.value)}
                                className="w-full input input-bordered"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={!isChanged}
                            className={`btn btn-neutral w-full mt-2 hover:bg-gray-700 ${
                                !isChanged
                                    ? "opacity-50 cursor-not-allowed"
                                    : ""
                            }`}
                            // className="btn btn-neutral w-full mt-2 hover:bg-gray-700"
                        >
                            Save Changes
                        </button>
                    </form>
                </div>

                {/* Right: Book Stats + Chart */}
                <div className="bg-white p-6 shadow rounded-xl">
                    <h3 className="text-xl font-bold mb-4 text-center">
                        Bookshelf Summary
                    </h3>
                    <p className="mb-4 text-center">
                        <span className="font-medium">Total Books:</span>{" "}
                        {books.length}
                    </p>

                    {/* Pie Chart */}
                    {categoryData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    className="[&_path]:outline-none"
                                    data={categoryData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={100}
                                    fill="#8884d8"
                                    label
                                >
                                    {categoryData.map((_, index) => (
                                        <Cell
                                            key={index}
                                            fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="text-center text-sm text-gray-500 mt-10">
                            No book data available for chart.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MyProfile;
