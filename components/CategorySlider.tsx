"use client";

import { Icons } from "./Icons";
import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
    { id: 'all', name: 'All spaces', icon: Icons.Building },
    { id: 'photo', name: 'Photo Studio', icon: Icons.Sparkles },
    { id: 'film', name: 'Film Studio', icon: Icons.Cinema },
    { id: 'warehouse', name: 'Warehouse', icon: Icons.Warehouse },
    { id: 'gallery', name: 'Gallery', icon: Icons.Gallery },
    { id: 'restaurant', name: 'Restaurant', icon: Icons.Restaurant },
    { id: 'apartment', name: 'Apartment', icon: Icons.Apartment },
    { id: 'office', name: 'Office Space', icon: Icons.Office },
    { id: 'venue', name: 'Venue', icon: Icons.Building },
    { id: 'private', name: 'Private Party', icon: Icons.Users },
    { id: 'meeting', name: 'Meeting', icon: Icons.Meeting },
];

interface CategorySliderProps {
    activeCategory: string;
    onCategoryChange: (id: string) => void;
}

export default function CategorySlider({ activeCategory, onCategoryChange }: CategorySliderProps) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);

    const checkScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
        }
    };

    useEffect(() => {
        checkScroll();
        window.addEventListener('resize', checkScroll);
        return () => window.removeEventListener('resize', checkScroll);
    }, []);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = 300;
            scrollContainerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="relative group bg-white border-b border-zinc-100">
            <div className="container mx-auto px-4 md:px-6 flex items-center h-20">

                {/* Left Arrow */}
                {showLeftArrow && (
                    <button
                        onClick={() => scroll('left')}
                        className="absolute left-4 md:left-6 z-10 w-8 h-8 rounded-full bg-white shadow-lg border border-zinc-200 flex items-center justify-center hover:scale-110 transition-transform"
                    >
                        <ChevronLeft className="w-5 h-5 text-zinc-600" />
                    </button>
                )}

                <div
                    ref={scrollContainerRef}
                    onScroll={checkScroll}
                    className="flex items-center gap-8 overflow-x-auto scrollbar-hide flex-1 h-full"
                >
                    {categories.map((category) => {
                        const Icon = category.icon;
                        const isActive = activeCategory === category.id;
                        return (
                            <button
                                key={category.id}
                                onClick={() => onCategoryChange(category.id)}
                                className={cn(
                                    "flex flex-col items-center justify-center gap-2 min-w-fit px-2 h-full border-b-[3px] transition-all",
                                    isActive
                                        ? "border-[#F0533F] text-[#F0533F]"
                                        : "border-transparent text-zinc-500 hover:text-zinc-800 hover:border-zinc-200"
                                )}
                            >
                                <Icon className={cn("w-6 h-6", isActive ? "text-[#F0533F]" : "text-zinc-400")} />
                                <span className="text-xs font-bold whitespace-nowrap">{category.name}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Right Arrow */}
                {showRightArrow && (
                    <button
                        onClick={() => scroll('right')}
                        className="absolute right-4 md:right-6 z-10 w-8 h-8 rounded-full bg-white shadow-lg border border-zinc-200 flex items-center justify-center hover:scale-110 transition-transform"
                    >
                        <ChevronRight className="w-5 h-5 text-zinc-600" />
                    </button>
                )}
            </div>
        </div>
    );
}
