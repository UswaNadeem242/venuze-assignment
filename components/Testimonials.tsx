"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const stats = [
    { value: "1,500+", label: "Verified Venues Approved", bg: "bg-[#FF6B6B]" },
    { value: "7,500+", label: "Events Successfully Hosted", bg: "bg-[#F0533F]" },
    { value: "35+", label: "Cities Across the Region", bg: "bg-[#FFA726]" },
    { value: "4.8★", label: "Average Host Rating", bg: "bg-[#FFD54F]" },
];

const testimonials = [
    {
        id: 1,
        name: "Michael Carter",
        role: "Wedding Planner",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
        quote: "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
        bgColor: "bg-gradient-to-br from-[#E8D5F2] to-[#D5E5F2]"
    },
    {
        id: 2,
        name: "Ayesha M.",
        role: "Event Organizer",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
        quote: "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
        bgColor: "bg-gradient-to-br from-[#D0F0E8] to-[#E0F5F0]"
    },
    {
        id: 3,
        name: "David Chen",
        role: "Corporate Events",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
        quote: "Amazing platform with excellent venues. Made our corporate event planning effortless.",
        bgColor: "bg-gradient-to-br from-[#FFE8D5] to-[#FFF0E0]"
    },
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const getVisibleTestimonials = () => {
        return [
            testimonials[currentIndex],
            testimonials[(currentIndex + 1) % testimonials.length],
        ];
    };

    const visibleTestimonials = getVisibleTestimonials();

    return (
        <section className="py-24 bg-gradient-to-br from-[#FFF5E6] via-[#FFE8E8] to-[#FFF0F0]">
            <div className="container mx-auto px-4">

                {/* Header */}
                <div className="text-center max-w-4xl mx-auto mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-black mb-3">
                        Trusted by Event Creators Who Demand Excellence
                    </h2>
                    <p className="text-zinc-600 text-base">
                        Join thousands of planners and hosts who love our seamless discovery and booking experience.                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                    {stats.map((stat, idx) => (
                        <div
                            key={idx}
                            className={`${stat.bg} rounded-2xl px-6 py-6 text-center shadow-md hover:shadow-lg transition-shadow`}
                        >
                            <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                                {stat.value}
                            </div>
                            <div className="text-white/90 text-xs font-medium">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Testimonials Slider */}
                <div className="relative">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        {visibleTestimonials.map((testimonial, idx) => (
                            <div
                                key={testimonial.id}
                                className={`${testimonial.bgColor} rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow min-h-[240px] ${idx === 1 ? 'hidden md:block' : ''}`}
                            >
                                <div className="flex h-full">
                                    {/* Left: Portrait Image */}
                                    <div className="relative w-32 md:w-28 shrink-0">
                                        <Image
                                            src={testimonial.image}
                                            alt={testimonial.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>

                                    {/* Right: Content */}
                                    <div className="flex-1 p-6 flex flex-col justify-center">
                                        <p className="text-zinc-800 text-sm leading-relaxed mb-4">
                                            {testimonial.quote}
                                        </p>
                                        <div>
                                            <div className="font-bold text-black text-sm">
                                                {testimonial.name}
                                            </div>
                                            <div className="text-xs text-zinc-600">
                                                by {testimonial.role}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Navigation Arrows - Bottom Right */}
                    <div className="flex justify-end gap-2">
                        <button
                            onClick={prevSlide}
                            className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-zinc-600 hover:bg-zinc-100 transition-all shadow-sm"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-zinc-600 hover:bg-zinc-100 transition-all shadow-sm"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
}
