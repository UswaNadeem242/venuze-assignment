"use client";

import { MapPin, Maximize2, Minimize2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface ResultsMapProps {
    venues: any[];
}

export default function ResultsMap({ venues }: ResultsMapProps) {
    const [activePin, setActivePin] = useState<number | null>(null);

    return (
        <div className="relative w-full h-full bg-[#f8f9fa] overflow-hidden rounded-3xl border border-zinc-200">
            {/* Mock Map Background (Stylized as a clean map) */}
            <div className="absolute inset-0 bg-[#f8f9fa]">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
                    <defs>
                        <pattern id="grid" width="120" height="120" patternUnits="userSpaceOnUse">
                            <path d="M 120 0 L 0 0 0 120" fill="none" stroke="#e9ecef" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />

                    {/* Abstract roads */}
                    <path d="M 0 150 Q 250 140 500 200 T 1000 150" stroke="#fff" strokeWidth="30" fill="none" />
                    <path d="M 400 0 V 1000" stroke="#fff" strokeWidth="25" fill="none" />
                    <path d="M 0 500 H 1000" stroke="#fff" strokeWidth="20" fill="none" />
                    <path d="M 200 0 L 800 1000" stroke="#fff" strokeWidth="15" fill="none" opacity="0.5" />

                    {/* River Thames mockup */}
                    <path d="M 0 800 Q 300 750 600 850 T 1000 700" stroke="#e0f2fe" strokeWidth="80" fill="none" />

                    {/* Labels */}
                    <text x="420" y="320" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" fill="#adb5bd">London</text>
                    <text x="550" y="580" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="500" fill="#ced4da">Covent Garden</text>
                    <text x="350" y="450" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="500" fill="#ced4da">Soho</text>
                    <text x="680" y="780" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="500" fill="#ced4da">South Bank</text>
                </svg>
            </div>

            {/* Pins */}
            {venues.map((venue, i) => {
                const positions = [
                    { top: '25%', left: '42%' },
                    { top: '55%', left: '58%' },
                    { top: '35%', left: '32%' },
                    { top: '68%', left: '45%' },
                    { top: '42%', left: '72%' },
                    { top: '50%', left: '25%' },
                ];
                const pos = positions[i % positions.length];

                return (
                    <div
                        key={venue.id}
                        className="absolute z-20"
                        style={{ top: pos.top, left: pos.left }}
                    >
                        <button
                            onClick={() => setActivePin(activePin === venue.id ? null : venue.id)}
                            className={cn(
                                "relative w-10 h-10 flex items-center justify-center transition-all transform hover:scale-110",
                                activePin === venue.id ? "scale-110" : ""
                            )}
                        >
                            <div className={cn(
                                "absolute inset-0 rounded-full border-2 transition-all",
                                activePin === venue.id ? "bg-[#F0533F] border-white scale-125 shadow-xl" : "bg-white border-[#F0533F] shadow-lg"
                            )} />
                            <MapPin className={cn(
                                "w-6 h-6 z-10",
                                activePin === venue.id ? "text-white" : "text-[#F0533F]"
                            )} />
                        </button>

                        {/* Popup Card */}
                        <AnimatePresence>
                            {activePin === venue.id && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                                    className="absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-64 bg-white rounded-2xl shadow-2xl overflow-hidden z-30 ring-1 ring-black/5"
                                >
                                    <div className="relative h-32">
                                        <Image src={venue.images[0]} alt={venue.title} fill className="object-cover" />
                                        <div className="absolute top-2 right-2 flex gap-1">
                                            <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[8px] font-black text-zinc-800">Verified</div>
                                        </div>
                                    </div>
                                    <div className="p-3">
                                        <h4 className="text-sm font-bold text-black truncate mb-0.5">{venue.title}</h4>
                                        <p className="text-[10px] text-zinc-400 font-bold mb-3">{venue.location}</p>
                                        <div className="flex items-center justify-between border-t border-zinc-100 pt-3 mt-1">
                                            <div className="flex flex-col">
                                                <span className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest">From</span>
                                                <span className="text-sm font-black text-black">{venue.price}/hr</span>
                                            </div>
                                            <button className="px-4 py-1.5 bg-[#F0533F] text-white rounded-lg text-[10px] font-bold shadow-lg shadow-[#F0533F]/20">Details</button>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                );
            })}

            {/* Map Controls */}
            <div className="absolute top-6 right-6 flex flex-col gap-2 z-40">
                <button className="p-2.5 bg-white rounded-xl shadow-xl border border-zinc-100 hover:bg-zinc-50 transition-colors">
                    <Maximize2 className="w-5 h-5 text-zinc-700" />
                </button>
                <button className="p-2.5 bg-white rounded-xl shadow-xl border border-zinc-100 hover:bg-zinc-50 transition-colors">
                    <Minimize2 className="w-5 h-5 text-zinc-700" />
                </button>
            </div>

            {/* Bottom Floating Info */}
            <div className="absolute bottom-6 left-6 z-40">
                <div className="bg-zinc-900 text-white px-5 py-2.5 rounded-full shadow-2xl flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#F0533F] rounded-full animate-pulse shadow-[0_0_10px_#F0533F]" />
                    <span className="text-[11px] font-black uppercase tracking-widest">London Area</span>
                </div>
            </div>
        </div>
    );
}

// Utility function copied for completeness if not globally available
function cn(...inputs: any[]) {
    return inputs.filter(Boolean).join(' ');
}
