"use client";

import { Icons } from "./Icons";
import { Search, ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface CompactSearchBarProps {
    className?: string;
}

export default function CompactSearchBar({ className }: CompactSearchBarProps) {
    const [activeTab, setActiveTab] = useState<'venue' | 'vendors'>('venue');

    return (
        <div className={cn(
            "flex items-center bg-white border border-zinc-200 rounded-full py-1.5 pl-2 pr-2 shadow-sm hover:shadow-md transition-shadow cursor-pointer",
            className
        )}>
            {/* Tabs Toggle */}
            <div className="flex bg-[#F2F4F7] p-1 rounded-full gap-1">
                <button
                    onClick={(e) => { e.stopPropagation(); setActiveTab('venue'); }}
                    className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold transition-all",
                        activeTab === 'venue' ? "bg-[#F0533F] text-white" : "text-zinc-500 hover:text-zinc-700"
                    )}
                >
                    Venues
                </button>
                <button
                    onClick={(e) => { e.stopPropagation(); setActiveTab('vendors'); }}
                    className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold transition-all",
                        activeTab === 'vendors' ? "bg-[#F0533F] text-white" : "text-zinc-500 hover:text-zinc-700"
                    )}
                >
                    Services
                </button>
            </div>

            <div className="h-4 w-px bg-zinc-200 mx-3" />

            {/* Where */}
            <div className="flex flex-col px-1">
                <span className="text-xs font-bold text-zinc-800">Dubai</span>
            </div>

            <div className="h-4 w-px bg-zinc-200 mx-3" />

            {/* When */}
            <div className="flex flex-col px-1">
                <span className="text-xs font-bold text-zinc-800 line-clamp-1">Anytime</span>
            </div>

            <div className="h-4 w-px bg-zinc-200 mx-3" />

            {/* Guests */}
            <div className="flex flex-col px-1">
                <span className="text-xs font-bold text-zinc-800">10</span>
            </div>

            {/* Search Button */}
            <div className="ml-3 w-8 h-8 rounded-full bg-[#F0533F] flex items-center justify-center text-white shrink-0">
                <Search className="w-4 h-4" strokeWidth={3} />
            </div>
        </div>
    );
}
