import React from "react";
import { Link, NavLink } from "react-router";
import navLogo from "../assets/navLogo_001.png";
import AuthProvider from "../contexts/AuthProvider";
import useAuth from "../hooks/useAuth";

const NavBar = () => {
    const { user, logOut, loading } = useAuth(AuthProvider);

    const handleLogOut = () => {
        logOut()
            .then(() => {
                console.log("LogOut successfully");
            })
            .catch((error) => {
                console.log(error);
            });
    };

    // console.log("this is the access token: ", user.accessToken);

    return (
        <div className="navbar bg-base-100 shadow-md fixed top-0 z-50 px-4">
            <div className="navbar-start">
                <div className="dropdown">
                    <label tabIndex={0} className="btn btn-ghost lg:hidden">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </label>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52"
                    >
                        <li>
                            <NavLink to="/home">Home</NavLink>
                        </li>
                        <li>
                            <NavLink to="/bookshelf">Bookshelf</NavLink>
                        </li>
                        <li>
                            <NavLink to="/add-book">Add Book</NavLink>
                        </li>
                        <li>
                            <NavLink to="/my-books">My Books</NavLink>
                        </li>
                        <li>
                            <NavLink to="/profile">Profile</NavLink>
                        </li>
                    </ul>
                </div>
                <Link to="/" className="btn btn-ghost text-xl font-bold">
                    <img className="max-w-40" src={navLogo} alt="" />
                </Link>
            </div>

            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <li>
                        <NavLink to="/home">Home</NavLink>
                    </li>
                    <li>
                        <NavLink to="/bookshelf">Bookshelf</NavLink>
                    </li>
                    <li>
                        <NavLink to="/add-book">Add Book</NavLink>
                    </li>
                    <li>
                        <NavLink to="/my-books">My Books</NavLink>
                    </li>
                    <li>
                        <NavLink to="/profile">Profile</NavLink>
                    </li>
                </ul>
            </div>

            <div className="navbar-end flex gap-3">
                {loading ? (
                    <span className="loading loading-spinner loading-sm mr-5"></span>
                ) : (
                    <>
                        {!user ? (
                            <>
                                <Link to="/login" className="btn btn-sm">
                                    Login
                                </Link>
                            </>
                        ) : (
                            <div className="dropdown dropdown-end">
                                <div
                                    tabIndex={0}
                                    role="button"
                                    className="btn btn-ghost btn-circle avatar"
                                >
                                    <div className="w-10 rounded-full">
                                        {user?.photoURL ? (
                                            <img
                                                src={user?.photoURL}
                                                alt={
                                                    user?.displayName || "User"
                                                }
                                            />
                                        ) : (
                                            <div className="w-full h-full rounded-full bg-gray-300 flex items-center justify-center text-white font-semibold">
                                                {user?.displayName
                                                    ?.slice(0, 3)
                                                    .toUpperCase() || "U"}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <ul
                                    tabIndex={0}
                                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
                                >
                                    <li>
                                        <a className="justify-between">
                                            {user?.displayName || "User"}
                                        </a>
                                    </li>
                                    <li>
                                        <a onClick={handleLogOut}>Logout</a>
                                    </li>
                                </ul>
                                <Link
                                    onClick={handleLogOut}
                                    className="btn btn-sm ml-3"
                                >
                                    LogOut
                                </Link>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default NavBar;
