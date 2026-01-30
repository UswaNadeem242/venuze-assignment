"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import SearchBar from "./SearchBar";
import banner from '@/public/assets/image/banner.png'; // Using existing banner as one of the slides
// You might want to add more images here for the slider

const slides = [
    {
        id: 1,
        image: banner,
        alt: "Luxury Venue Party",
    },
    {
        id: 2,
        // Placeholder using the same image for demo, replace with real images later
        image: banner,
        alt: "Elegant Wedding",
    },
    {
        id: 3,
        // Placeholder using the same image for demo
        image: banner,
        alt: "Corporate Event",
    },
];

export default function Banner() {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Auto-slide effect
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-[85vh] min-h-[900px] flex flex-col justify-end pb-20">
            {/* Background Slider */}
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100 z-0" : "opacity-0 -z-10"
                        }`}
                >
                    <Image
                        src={slide.image}
                        alt={slide.alt}
                        fill
                        className="object-cover brightness-[0.7]" // Darker overlay for text readability
                        priority={index === 0}
                    />
                </div>
            ))}

            {/* Dotted Pattern Overlay (Optional, to mimic reference texture if needed) */}
            <div className="absolute inset-0 z-[1] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 flex flex-col items-center h-full justify-center">

                <div className="text-center mb-8 animate-in fade-in zoom-in duration-1000">

                    <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
                        Celebrate in venues <br className="hidden md:block" />
                        big and small
                    </h1>
                    {/* Dotted Line Decoration (Simplified CSS version) */}

                </div>

                {/* Search Bar - Positioned overlapping or just below center */}
                <div className="w-full max-w-5xl">
                    <SearchBar />
                </div>

                {/* Slider Indicators */}
                <div className="flex gap-2 mt-8">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-2.5 h-2.5 rounded-full transition-all ${index === currentSlide ? "bg-primary w-8" : "bg-white/50 hover:bg-white"
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
