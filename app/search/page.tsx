"use client";

import Link from "next/link";
import Image from "next/image";
import SearchBar from "@/components/SearchBar";
import Navbar from "@/components/Navbar";
import CategorySlider from "@/components/CategorySlider";
import { SlidersHorizontal, ArrowUpDown, ChevronDown, LayoutGrid, Map as MapIcon, ChevronLeft, ChevronRight, Search } from "lucide-react";
import VenueCard from "@/components/VenueCard";
import ResultsMap from "@/components/ResultsMap";
import { useState } from "react";
import { cn } from "@/lib/utils";
import banner from "@/app/assets/image/banner.png";
import { Icons } from "@/components/Icons";
import logo from "@/app/assets/image/logo.png";
import { mockVenues } from "@/data/mockData";



export default function SearchPage() {
    const [viewMode, setViewMode] = useState<'grid' | 'map'>('map');
    const [activeCategory, setActiveCategory] = useState('photo');

    const handleCategoryChange = (id: string) => {
        setActiveCategory(id);
        if (typeof window !== 'undefined' && window.innerWidth < 768) {
            setViewMode('map');
        }
    };

    const filteredVenues = mockVenues?.filter(v =>
        activeCategory === 'all' || v.type === activeCategory
    );

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Page Header Area */}
            <div className="pt-16 md:pt-20">
                {/* Search Header for Mobile */}
                <div className="md:hidden px-4 mb-4">
                    <div className="flex items-center justify-between py-4 border-b border-zinc-100 mb-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="h-8 w-8 bg-[#F0533F] rounded-lg flex items-center justify-center p-1.5 shadow-lg shadow-[#F0533F]/20">
                                <Image src={logo} alt="V" className="w-full h-full object-contain brightness-0 invert" />
                            </div>
                            <span className="text-xl font-bold text-black tracking-tight">venuze</span>
                        </Link>
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-bold text-black">Add your listing</span>
                            <button className="w-10 h-10 flex items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm">
                                <div className="flex flex-col gap-1 items-center justify-center">
                                    <div className="w-4 h-[1.5px] bg-zinc-600 rounded-full" />
                                    <div className="w-4 h-[1.5px] bg-zinc-600 rounded-full" />
                                    <div className="w-4 h-[1.5px] bg-zinc-600 rounded-full" />
                                </div>
                            </button>
                        </div>
                    </div>

                    <div className="bg-white border border-zinc-200 rounded-2xl shadow-xl p-1.5 flex items-center mb-6 ring-1 ring-black/5">
                        <div className="flex-1 flex px-3 divide-x divide-zinc-100 items-center h-10">
                            <div className="flex flex-col flex-1 px-1">
                                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none mb-1">Where</span>
                                <span className="text-xs font-bold text-black truncate">London</span>
                            </div>
                            <div className="flex flex-col flex-1 px-3">
                                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none mb-1">When</span>
                                <span className="text-xs font-bold text-black truncate">Anytime</span>
                            </div>
                            <div className="flex flex-col flex-1 px-3">
                                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest leading-none mb-1">Guests</span>
                                <span className="text-xs font-bold text-zinc-400">Add</span>
                            </div>
                        </div>
                        <div className="bg-[#F0533F] w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-[#F0533F]/30 ml-2">
                            <Icons.Search className="w-5 h-5 text-white" />
                        </div>
                    </div>

                    <div className="flex gap-3 mb-6">
                        <button className="flex-1 flex items-center justify-center gap-2.5 py-3.5 bg-white border border-zinc-200 rounded-xl text-xs font-bold text-zinc-800 shadow-sm hover:bg-zinc-50 transition-colors">
                            <SlidersHorizontal className="w-4 h-4 text-zinc-500" />
                            Filters
                        </button>
                        <button className="flex-1 flex items-center justify-center gap-2.5 py-3.5 bg-white border border-zinc-200 rounded-xl text-xs font-bold text-zinc-800 shadow-sm hover:bg-zinc-50 transition-colors">
                            <ArrowUpDown className="w-4 h-4 text-zinc-500" />
                            Sort
                        </button>
                    </div>
                </div>

                {/* Sticky Header for Desktop */}
                <div className="sticky top-[72px] md:top-[80px] z-40 bg-white">
                    <div className="hidden md:block">
                        {/* Secondary Search Bar Area */}
                        <div className="container mx-auto px-6 py-4 flex items-center justify-between border-b border-zinc-100">
                            <div className="flex items-center gap-4 flex-1">
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                                        <Icons.Search className="w-4 h-4 text-zinc-400" />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Add keywords..."
                                        className="bg-zinc-100/80 border-none rounded-xl py-2.5 pl-11 pr-4 text-sm font-semibold focus:ring-2 focus:ring-[#F0533F]/20 w-80 transition-all"
                                    />
                                </div>
                                <div className="h-6 w-px bg-zinc-200 mx-1" />
                                <div className="flex gap-2">
                                    {[
                                        { label: 'Location', value: 'London' },
                                        { label: 'Dates', value: 'Quickly select' },
                                        { label: 'Guests', value: '10-20 guests' },
                                        { label: 'Price range', value: 'Filters' },
                                        { label: 'Utilities', value: 'Filters' },
                                    ].map((item) => (
                                        <button
                                            key={item.label}
                                            className="flex items-center gap-2 px-4 py-2 border border-zinc-200 rounded-full text-[11px] font-bold tracking-tight hover:bg-zinc-50 transition-all whitespace-nowrap"
                                        >
                                            <span className="text-zinc-400 uppercase tracking-widest">{item.label}:</span>
                                            <span className="text-black">{item.value}</span>
                                            <ChevronDown className="w-3 h-3 text-zinc-400" />
                                        </button>
                                    ))}
                                    <button className="flex items-center gap-2 px-5 py-2.5 bg-zinc-100 rounded-full text-[11px] font-bold hover:bg-zinc-200 transition-colors">
                                        <SlidersHorizontal className="w-3.5 h-3.5" />
                                        <span>Filters</span>
                                    </button>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 ml-4">
                                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Sort by:</span>
                                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-zinc-200 rounded-full text-xs font-bold hover:bg-zinc-50 transition-colors">
                                    Recommended
                                    <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
                                </button>
                            </div>
                        </div>
                    </div>

                    <CategorySlider activeCategory={activeCategory} onCategoryChange={handleCategoryChange} />
                </div>
            </div>

            {/* Results Section */}
            <div className="flex h-[calc(100vh-280px)] overflow-hidden">

                {/* Results List */}
                <div className={cn(
                    "flex-1 overflow-y-auto px-4 md:px-8 py-6 custom-scrollbar transition-all duration-500",
                    viewMode === 'map' ? 'hidden md:block md:flex-[0.6]' : 'flex-fill'
                )}>
                    <div className="container mx-auto max-w-7xl">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-lg md:text-xl font-bold text-black">
                                <span className="text-[#F0533F]">{filteredVenues.length} {activeCategory} spaces</span> near London
                            </h2>
                            <div className="hidden md:flex bg-zinc-100 p-1 rounded-xl">
                                <button
                                    onClick={() => setViewMode('map')}
                                    className={cn("p-2 rounded-lg transition-all", viewMode === 'map' ? "bg-white shadow-sm text-[#F0533F]" : "text-zinc-500")}
                                >
                                    <MapIcon className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={cn("p-2 rounded-lg transition-all", viewMode === 'grid' ? "bg-white shadow-sm text-[#F0533F]" : "text-zinc-500")}
                                >
                                    <LayoutGrid className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        <div className={cn(
                            "grid gap-6 md:gap-8",
                            viewMode === 'map' ? "grid-cols-2 lg:grid-cols-3" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                        )}>
                            {filteredVenues.map((venue) => (
                                <VenueCard key={venue.id} venue={venue} />
                            ))}
                        </div>

                        {/* Pagination Area */}
                        <div className="mt-12 mb-20 flex items-center justify-center gap-2">
                            <button className="p-2 rounded-full border border-zinc-200 hover:bg-zinc-50 disabled:opacity-30" disabled>
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            {[1, 2, 3, '...', 15].map((p, i) => (
                                <button
                                    key={i}
                                    className={cn(
                                        "w-10 h-10 rounded-full text-sm font-bold transition-all",
                                        p === 1 ? "bg-[#F0533F] text-white" : "hover:bg-zinc-50 text-zinc-600"
                                    )}
                                >
                                    {p}
                                </button>
                            ))}
                            <button className="p-2 rounded-full border border-zinc-200 hover:bg-zinc-50">
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Map Section (Desktop Only/Toggle) */}
                <div className={cn(
                    "hidden md:block transition-all duration-500 overflow-hidden",
                    viewMode === 'map' ? "flex-[0.4]" : "w-0 opacity-0"
                )}>
                    <div className="h-full w-full p-4 pl-0">
                        <ResultsMap venues={filteredVenues} />
                    </div>
                </div>

                {/* Mobile Floating Map Toggle */}
                <button
                    onClick={() => setViewMode(viewMode === 'grid' ? 'map' : 'grid')}
                    className="md:hidden fixed bottom-8 left-1/2 -translate-x-1/2 bg-zinc-900 text-white px-6 py-3 rounded-full flex items-center gap-2 shadow-2xl z-50 font-bold text-sm"
                >
                    {viewMode === 'grid' ? (
                        <><MapIcon className="w-4 h-4" /> Show Map</>
                    ) : (
                        <><LayoutGrid className="w-4 h-4" /> Show List</>
                    )}
                </button>
            </div>

            {/* Mobile Full Screen Map */}
            {viewMode === 'map' && (
                <div className="md:hidden fixed inset-0 z-60 pt-16 bg-white animate-in slide-in-from-bottom duration-300">
                    <button
                        onClick={() => setViewMode('grid')}
                        className="absolute top-20 left-4 z-70 p-3 bg-white rounded-full shadow-xl border border-zinc-100"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <ResultsMap venues={filteredVenues} />
                </div>
            )}
        </main>
    );
}
