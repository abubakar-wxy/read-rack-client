import React from 'react';
import { FaFacebook, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { Link } from 'react-router';

const Footer = () => {
    return (
        <footer className="bg-neutral text-neutral-content px-4 py-10 md:px-10">
            {/* Brand Name */}
            <div className="text-center mb-6">
                <Link
                    to="/"
                    className="text-2xl font-extrabold flex justify-center items-center gap-2 inline-block"
                >
                    ReadRack
                </Link>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-sm md:text-base font-semibold text-gray-300">
                <Link to="/" className="hover:text-white transition">
                    Home
                </Link>
                <Link to="/books" className="hover:text-white transition">
                    Explore Books
                </Link>
                <Link to="/reviews" className="hover:text-white transition">
                    Reviews
                </Link>
                <Link to="/dashboard" className="hover:text-white transition">
                    Dashboard
                </Link>
                <Link to="/contact" className="hover:text-white transition">
                    Contact
                </Link>
            </div>

            <hr className="my-6 border-t border-dashed border-gray-700" />

            {/* Contact & Socials */}
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-center md:text-left">
                    {/* Contact Info */}
                    <div>
                        <h3 className="font-bold mb-2">Contact Info</h3>
                        <p>
                            Email:{" "}
                            <a
                                href="mailto:abubakar.wxy@gmail.com"
                                className="hover:underline"
                            >
                                abubakar.wxy@gmail.com
                            </a>
                        </p>
                        <p>
                            Phone:{" "}
                            <a
                                href="tel:+8801879114768"
                                className="hover:underline"
                            >
                                +880 1879-114768
                            </a>
                        </p>
                        <p>Location: Mugda, Dhaka, Bangladesh</p>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h3 className="font-bold mb-3">Connect with Me</h3>
                        <div className="text-2xl flex justify-center md:justify-start gap-5">
                            <a
                                href="https://www.facebook.com/freelancerabubakar/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaFacebook className="text-[#018AFE]" />
                            </a>
                            <a
                                href="https://x.com/abubakar_wxy"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaXTwitter className="text-white" />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/abubakar24/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaLinkedin className="text-[#1680B9]" />
                            </a>
                            <a
                                href="https://www.youtube.com/@AbuBakar-TLBD"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaYoutube className="text-[#FF0000]" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Message */}
                    <div>
                        <h3 className="font-bold mb-2">About ReadRack</h3>
                        <p>
                            ReadRack is your personal digital bookshelf. Track
                            your reading progress, share reviews, and discover
                            new favorites with ease.
                        </p>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="mt-8 text-sm text-center text-gray-400">
                © {new Date().getFullYear()} ReadRack. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;