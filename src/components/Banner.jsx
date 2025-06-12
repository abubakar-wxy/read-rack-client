import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// image import
import banner1 from "../assets/banner01.jpg";
import banner2 from "../assets/banner02.jpg";
import banner3 from "../assets/banner03.jpg";
import banner4 from "../assets/banner04.jpg";

const Banner = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        fade: true,
        arrows: false,
    };

    const slides = [
        {
            image: banner4,
            title: "Track Your Reading Journey",
            description:
                "Log your progress, mark books as read, and stay motivated with your personal virtual bookshelf.",
        },
        {
            image: banner1,
            title: "Discover Your Next Favorite Book",
            description:
                "Explore curated recommendations and user reviews to find books that match your taste.",
        },
        {
            image: banner2,
            title: "Organize Your Digital Library",
            description:
                "Easily categorize, manage, and access all your favorite books in one clean and powerful interface.",
        },
        {
            image: banner3,
            title: "Join a Community of Book Lovers",
            description:
                "Share your reviews, upvote great reads, and connect with readers from around the world.",
        },
    ];

    return (
        <div className="relative w-full">
            <Slider {...settings}>
                {slides.map((slide, index) => (
                    <div key={index}>
                        <div
                            className="h-[80vh] w-full bg-cover bg-center relative"
                            style={{ backgroundImage: `url(${slide.image})` }}
                        >
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/50"></div>

                            {/* Content */}
                            <div className="absolute inset-0 flex items-center justify-start px-4 md:px-20">
                                <div className="text-white max-w-2xl bg-black/40 p-6 md:p-10 rounded-lg">
                                    <h2 className="text-2xl md:text-4xl font-bold mb-4">
                                        {slide.title}
                                    </h2>
                                    <p className="text-sm md:text-lg">
                                        {slide.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default Banner;
