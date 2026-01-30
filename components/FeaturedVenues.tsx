"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Heart, Share, Star, Users, Car, Ruler, MapPin, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { featuredVenues } from "@/data/mockData";
import { motion } from "framer-motion";

const categories = ["ROOFTOP", "GALLERY", "RESTAURANT", "OUTDOOR", "STUDIO", "TERRACE", "BALLROOM"];

export default function FeaturedVenues() {
    const [activeCategory, setActiveCategory] = useState("GALLERY");
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollContainerRef.current) {
            const { scrollLeft, clientWidth } = scrollContainerRef.current;
            // On large screens, we want to scroll by a larger amount to show new items
            const scrollAmount = window.innerWidth >= 1024 ? clientWidth : clientWidth * 0.8;
            const targetScroll = direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;

            scrollContainerRef.current.scrollTo({
                left: targetScroll,
                behavior: "smooth"
            });
        }
    };

    return (
        <section className="py-24 bg-gradient-to-b from-[#4A3F35] to-[#3D322C] relative overflow-hidden">
            {/* Background Image Overlay */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <Image
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
                    alt="Background"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-[#4A3F35]/80" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Featured Venues</h2>

                    {/* Categories Tabs - Scrollable on mobile */}
                    <div className="flex overflow-x-auto scrollbar-hide gap-2 md:gap-4 pb-4 md:justify-center -mx-4 px-4 md:mx-0 md:px-0">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "px-6 py-4 rounded-xl text-xs font-bold tracking-wider transition-all uppercase flex-none",
                                    activeCategory === cat
                                        ? "bg-[#F0533F] text-white shadow-lg"
                                        : "bg-[#6D635B] text-white/80 hover:bg-[#7D736B] hover:text-white"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Slider / Cards */}
                <div className="relative">
                    <div
                        ref={scrollContainerRef}
                        className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-8 -mx-4 px-4 md:mx-0 md:px-0"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {featuredVenues?.map((venue) => (
                            <div key={venue.id} className="flex-none w-[85%] sm:w-[45%] lg:w-[calc(25%-18px)] snap-start">
                                <FeaturedVenueCard venue={venue} />
                            </div>
                        ))}
                    </div>

                    {/* Navigation Arrows */}
                    <div className="flex justify-end gap-3 mt-4">
                        <button
                            onClick={() => scroll("left")}
                            className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-[#3D322C] transition-all bg-[#3D322C]/40 backdrop-blur-sm"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-[#3D322C] transition-all bg-[#3D322C]/40 backdrop-blur-sm"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            <style jsx global>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </section>
    );
}

function FeaturedVenueCard({ venue }: { venue: any }) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const nextImage = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % venue.images.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + venue.images.length) % venue.images.length);
    };

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group h-full flex flex-col"
        >
            {/* Image Slider */}
            <div className="relative h-48 w-full group/slider shrink-0">
                <Image
                    src={venue.images[currentImageIndex]}
                    alt={venue.title}
                    fill
                    className="object-cover"
                />

                {/* Overlays */}
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md flex items-center gap-1">
                    <Check className="w-3 h-3 text-white" />
                    <span className="text-[10px] font-bold text-white uppercase tracking-wide">Verified</span>
                </div>

                <div className="absolute top-3 right-3 flex gap-2">
                    <button className="p-1.5 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors backdrop-blur-sm">
                        <Share className="w-3.5 h-3.5" />
                    </button>
                    <button className="p-1.5 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors backdrop-blur-sm">
                        <Heart className="w-3.5 h-3.5" />
                    </button>
                </div>

                {/* Slider Controls */}
                <div className="absolute inset-y-0 left-0 flex items-center px-2 opacity-0 group-hover/slider:opacity-100 transition-opacity">
                    <button onClick={prevImage} className="p-1 rounded-full bg-white/80 hover:bg-white text-black shadow-md">
                        <ChevronLeft className="w-3 h-3" />
                    </button>
                </div>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 opacity-0 group-hover/slider:opacity-100 transition-opacity">
                    <button onClick={nextImage} className="p-1 rounded-full bg-white/80 hover:bg-white text-black shadow-md">
                        <ChevronRight className="w-3 h-3" />
                    </button>
                </div>

                {/* Dots */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                    {venue.images.map((_: any, i: number) => (
                        <div
                            key={i}
                            className={cn(
                                "w-1 h-1 rounded-full transition-all",
                                i === currentImageIndex ? "bg-white w-2" : "bg-white/50"
                            )}
                        />
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col grow">
                <h3 className="text-sm font-bold text-black leading-tight mb-1 line-clamp-2 min-h-[40px]">
                    {venue.title}
                </h3>

                <div className="flex items-center gap-1 text-[#F0533F] text-xs font-medium mb-3">
                    <MapPin className="w-3 h-3" />
                    {venue.location}
                </div>

                {/* Stats Row */}
                <div className="flex items-center gap-3 mb-3 border-b border-zinc-100 pb-3">
                    <div className="flex items-center gap-1 text-zinc-500 text-[10px] font-medium">
                        <Users className="w-3 h-3" />
                        {venue.capacity}
                    </div>
                    <div className="flex items-center gap-1 text-zinc-500 text-[10px] font-medium">
                        <Ruler className="w-3 h-3" />
                        {venue.size}
                    </div>
                    <div className="flex items-center gap-1 text-zinc-500 text-[10px] font-medium">
                        <Car className="w-3 h-3" />
                        Free
                    </div>
                </div>

                {/* Tags */}
                <div className="mb-4">
                    <span className="bg-[#f9f9f9] text-zinc-500 text-[10px] font-semibold px-2 py-1 rounded-full">
                        +25 more
                    </span>
                </div>

                {/* Footer */}
                <div className="mt-auto flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-black font-medium">from <span className="text-black font-bold text-sm">${venue.price}/hour</span></span>
                    </div>
                    <button className="border border-[#F0533F] text-[#F0533F] hover:bg-[#F0533F] hover:text-white px-4.5 py-2.5 rounded-lg text-xs font-bold transition-all">
                        View details
                    </button>
                </div>
            </div>
        </motion.div>
    )
}
