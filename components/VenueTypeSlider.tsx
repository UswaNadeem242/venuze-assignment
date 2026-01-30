"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { venueTypes } from "@/data/mockData";



export default function VenueTypeSlider() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [scrollPosition, setScrollPosition] = useState(0);

    const scroll = (direction: 'left' | 'right') => {
        if (containerRef.current) {
            const { scrollLeft, clientWidth } = containerRef.current;
            const scrollAmount = clientWidth * 0.8;
            const targetScroll = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;

            containerRef.current.scrollTo({
                left: targetScroll,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="relative w-full">
            {/* Cards Container */}
            <div
                ref={containerRef}
                className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-8 px-1"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {venueTypes?.map((venue) => (
                    <motion.div
                        key={venue.id}
                        whileHover={{ y: -5 }}
                        className="relative flex-none w-[85%] sm:w-[45%] lg:w-[calc(25%-18px)] aspect-4/5 rounded-3xl overflow-hidden cursor-pointer snap-start group"
                    >
                        {/* Badge */}
                        <div className="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                            <span className="text-white text-[10px] md:text-xs font-bold tracking-tight">
                                {venue.count} Venues
                            </span>
                        </div>

                        {/* Image */}
                        <Image
                            src={venue.image}
                            alt={venue.title}
                            fill
                            className="object-cover"
                        />

                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent z-10" />

                        {/* Content */}
                        <div className="absolute bottom-6 left-6 z-20">
                            <h3 className="text-white text-xl   md:text-2xl font-bold leading-tight">
                                {venue.title}
                            </h3>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Navigation Controls */}
            <div className="flex justify-end gap-3 mt-4 md:mt-2">
                <button
                    onClick={() => scroll('left')}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-zinc-200 flex items-center justify-center bg-white text-black hover:bg-zinc-50 transition-all shadow-sm group"
                    aria-label="Previous"
                >
                    <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 group-hover:-translate-x-0.5 transition-transform" />
                </button>
                <button
                    onClick={() => scroll('right')}
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-zinc-200 flex items-center justify-center bg-white text-black hover:bg-zinc-50 transition-all shadow-sm group"
                    aria-label="Next"
                >
                    <ChevronRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-0.5 transition-transform" />
                </button>
            </div>

            <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
        </div>
    );
}
