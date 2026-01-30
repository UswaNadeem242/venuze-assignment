"use client";

import Image from "next/image";
import { useState } from "react";
import { Heart, Star, ChevronLeft, ChevronRight, Share2, MapPin, Users, Maximize2, Car } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Icons } from "./Icons";
import { cn } from "@/lib/utils";

interface VenueCardProps {
    venue: {
        id: number;
        title: string;
        location: string;
        price: string;
        rating: number;
        images: any[];
        isVerified?: boolean;
        capacity?: string;
        size?: string;
        parking?: boolean;
    };
}

export default function VenueCard({ venue }: VenueCardProps) {
    const [currentImage, setCurrentImage] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImage((prev) => (prev + 1) % venue.images.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImage((prev) => (prev - 1 + venue.images.length) % venue.images.length);
    };

    return (
        <div
            className="group bg-white rounded-3xl overflow-hidden border border-zinc-100 transition-all hover:shadow-xl flex flex-col h-full"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Image Section */}
            <div className="relative aspect-4/3 overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentImage}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="h-full w-full"
                    >
                        <Image
                            src={venue.images[currentImage]}
                            alt={venue.title}
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Overlays */}
                {venue.isVerified && (
                    <div className="absolute top-4 left-4 bg-zinc-900/60 backdrop-blur-sm px-3 py-1.5 rounded-xl text-[9px] font-bold text-white z-10 shadow-sm flex items-center gap-1.5">
                        <Icons.CheckCircle2 className="w-3 h-3" />
                        <span>Verified</span>
                    </div>
                )}

                <div className="absolute top-4 right-4 flex gap-2 z-10">
                    <button className="p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white text-zinc-800 transition-colors shadow-sm border border-zinc-200/50">
                        <Heart className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white text-zinc-800 transition-colors shadow-sm border border-zinc-200/50">
                        <Share2 className="w-4 h-4" />
                    </button>
                </div>

                {/* Navigation Arrows */}
                {isHovered && (
                    <>
                        <button
                            onClick={prevImage}
                            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white text-zinc-800 z-10 transition-all"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            onClick={nextImage}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white text-zinc-800 z-10 transition-all"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </>
                )}

                {/* Bullet Indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                    {venue.images.map((_, i) => (
                        <div
                            key={i}
                            className={cn(
                                "w-1.5 h-1.5 rounded-full transition-all",
                                currentImage === i ? "bg-white scale-125" : "bg-white/50"
                            )}
                        />
                    ))}
                </div>
            </div>

            {/* Content Section */}
            <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-black mb-1 line-clamp-1">{venue.title}</h3>

                <div className="flex items-center gap-1.5 text-zinc-500 mb-4">
                    <MapPin className="w-3.5 h-3.5 text-[#F0533F]" />
                    <span className="text-xs font-semibold">{venue.location}</span>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                    <div className="flex items-center gap-1.5 bg-zinc-50 px-2.5 py-1.5 rounded-lg border border-zinc-100">
                        <Users className="w-3.5 h-3.5 text-zinc-400" />
                        <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-wide">{venue.capacity || '123'}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-zinc-50 px-2.5 py-1.5 rounded-lg border border-zinc-100">
                        <Icons.Maximize className="w-3.5 h-3.5 text-zinc-400" />
                        <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-wide">{venue.size || '123 Sq ft'}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-zinc-50 px-2.5 py-1.5 rounded-lg border border-zinc-100">
                        <Car className="w-3.5 h-3.5 text-zinc-400" />
                        <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-wide">Free parking</span>
                    </div>
                </div>

                <div className="mt-auto h-px bg-zinc-100 mb-4" />

                <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">From</span>
                        <div className="flex items-baseline gap-1">
                            <span className="text-lg font-black text-black">{venue.price}</span>
                            <span className="text-sm font-bold text-zinc-500">/hour</span>
                        </div>
                    </div>

                    <button className="px-6 py-2.5 rounded-xl border border-[#F0533F] text-[#F0533F] text-xs font-bold hover:bg-[#F0533F]/5 transition-colors">
                        View details
                    </button>
                </div>
            </div>
        </div>
    );
}
