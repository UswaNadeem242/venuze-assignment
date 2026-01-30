"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import banner from "@/public/assets/image/banner2.png";
import { vendorCategories } from "@/data/mockData";



export default function TrustedVendors() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollContainerRef.current) {
            const { scrollLeft, clientWidth } = scrollContainerRef.current;
            // On large screens, we want to scroll by a larger amount
            const scrollAmount = window.innerWidth >= 1024 ? clientWidth : clientWidth * 0.8;
            const targetScroll = direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;

            scrollContainerRef.current.scrollTo({
                left: targetScroll,
                behavior: "smooth"
            });
        }
    };

    return (
        <section className="py-24 bg-[#FFF8E7] overflow-hidden">
            <div className="container mx-auto px-4">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                        Complete Your Event with our Trusted Vendors
                    </h2>
                    <p className="text-black text-sm md:text-base leading-relaxed">
                        Venues are just the beginning. Discover caterers, decorators, photographers, entertainment, and more all in one place, ready to bring your event project to life.
                    </p>
                </div>

                {/* Vendor Slider */}
                <div className="relative mb-12">
                    <div
                        ref={scrollContainerRef}
                        className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {vendorCategories.map((category, idx) => (
                            <div
                                key={idx}
                                className="flex-none w-[85%] sm:w-[45%] lg:w-[calc(25%-18px)] snap-start group relative h-[300px] md:h-[400px] rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
                            >
                                <Image
                                    src={category.image}
                                    alt={category.title}
                                    fill
                                    className="object-cover"
                                />
                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-60 transition-opacity duration-300" />

                                {/* Text Content */}
                                <div className="absolute bottom-6 left-6 z-10">
                                    <h3 className="text-white text-xl md:text-2xl font-bold">{category.title}</h3>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex justify-end gap-3 mt-8">
                        <button
                            onClick={() => scroll("left")}
                            className="w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:border-zinc-400 hover:text-black transition-all shadow-sm"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className="w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-600 hover:border-zinc-400 hover:text-black transition-all shadow-sm"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Grow Your Business Banner */}
                <div className="w-full md:rounded-[40px] overflow-hidden shadow-2xl mt-12 md:mt-24">
                    <Image
                        src={banner}
                        alt="Grow Your Business with Venuze"
                        className="w-full h-auto"
                    />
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
