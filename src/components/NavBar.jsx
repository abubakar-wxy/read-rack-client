import React from "react";
import { Link, NavLink } from "react-router";
import navLogo from '../assets/navLogo_001.png'

const NavBar = () => {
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

            <div className="navbar-end">
                {/* Auth status conditional buttons */}
                <Link to="/login" className="btn btn-outline btn-sm">
                    Login
                </Link>
                {/* <button className="btn btn-sm btn-error text-white">Logout</button> */}
            </div>
        </div>
    );
};

export default NavBar;
