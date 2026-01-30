"use client";

import { Icons } from "@/components/Icons";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, Clock, Search, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function SearchBar() {
    const [activeTab, setActiveTab] = useState<'venue' | 'vendors'>('venue');
    const [openDropdown, setOpenDropdown] = useState<'none' | 'where' | 'when' | 'guests' | 'services'>('none');

    // State for inputs
    const [location, setLocation] = useState("Dubai, UAE");
    const [date, setDate] = useState("Anytime");
    const [guests, setGuests] = useState("10-20");
    const [service, setService] = useState("Services");

    // Calendar State
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

    const handlePrevMonth = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
    };

    const handleNextMonth = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
    };

    const handleDateClick = (e: React.MouseEvent, day: number) => {
        e.stopPropagation();
        const selected = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        setDate(selected.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
        setOpenDropdown('none');
    };

    // Time State
    const [startTime, setStartTime] = useState("9:00 AM");
    const [endTime, setEndTime] = useState("9:00 PM");
    const [activeTimeSelect, setActiveTimeSelect] = useState<'none' | 'start' | 'end'>('none');

    const generateTimes = () => {
        const times = [];
        for (let i = 0; i < 24; i++) {
            const hour = i % 12 === 0 ? 12 : i % 12;
            const ampm = i < 12 ? 'AM' : 'PM';
            times.push(`${hour}:00 ${ampm}`);
            times.push(`${hour}:30 ${ampm}`);
        }
        return times;
    };
    const times = generateTimes();

    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpenDropdown('none');
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const toggleDropdown = (name: 'where' | 'when' | 'guests' | 'services') => {
        setOpenDropdown(openDropdown === name ? 'none' : name);
    };

    const handleSelectLocation = (loc: string) => {
        setLocation(loc);
        setOpenDropdown('none');
    };

    const handleSelectGuestCount = (count: string) => {
        setGuests(count);
        setOpenDropdown('none');
    };

    return (
        <div className="w-full relative z-20 flex flex-col items-center px-4" ref={dropdownRef}>

            {/* Desktop Tabs - Floating above the bar (Original Design) */}
            <div className="hidden md:flex bg-white p-1.5 rounded-full shadow-lg flex items-center gap-1 mb-4 z-20">
                <button
                    onClick={() => { setActiveTab('venue'); setOpenDropdown('none'); }}
                    className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'venue' ? 'bg-[#F0533F] text-white shadow-sm' : 'bg-transparent text-black hover:bg-zinc-50'
                        }`}
                >
                    <Icons.Building className="w-4 h-4" />
                    Venue
                </button>
                <button
                    onClick={() => { setActiveTab('vendors'); setOpenDropdown('none'); }}
                    className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'vendors' ? 'bg-[#F0533F] text-white shadow-sm' : 'bg-transparent text-black hover:bg-zinc-50'
                        }`}
                >
                    <Icons.Sparkles className="w-4 h-4" />
                    Vendors
                </button>
            </div>

            {/* Main Search Bar Container */}
            <div className="bg-white w-full max-w-5xl rounded-[2rem] md:rounded-full shadow-2xl flex flex-col md:flex-row md:items-center relative p-4 md:pl-8 md:pr-2 md:py-2">

                {/* Mobile Tabs - Integrated inside the card (Matching Mobile Reference) */}
                <div className="flex md:hidden bg-[#F2F4F7] p-1 rounded-2xl gap-1 mb-4">
                    <button
                        onClick={() => { setActiveTab('venue'); setOpenDropdown('none'); }}
                        className={`flex-1 flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'venue' ? 'bg-[#F0533F] text-white shadow-sm' : 'text-zinc-500'
                            }`}
                    >
                        <Icons.Building className="w-4 h-4" />
                        Venue
                    </button>
                    <button
                        onClick={() => { setActiveTab('vendors'); setOpenDropdown('none'); }}
                        className={`flex-1 flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'vendors' ? 'bg-[#F0533F] text-white shadow-sm' : 'text-zinc-500'
                            }`}
                    >
                        <Icons.Sparkles className="w-4 h-4" />
                        Vendors
                    </button>
                </div>

                {/* Inputs Wrapper */}
                <div className="flex flex-col md:flex-row flex-1">
                    {/* Where Input */}
                    <div
                        className={cn(
                            "relative cursor-pointer py-4 md:py-2 px-2 md:px-4 rounded-2xl md:rounded-full transition-all hover:bg-zinc-100/50 flex-1 border-b border-zinc-100 md:border-none",
                            openDropdown === 'where' && "bg-zinc-100/50"
                        )}
                        onClick={() => toggleDropdown('where')}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex flex-col">
                                <label className="text-[10px] md:text-xs font-bold text-zinc-400 uppercase tracking-wider mb-0.5">Where</label>
                                <span className="text-lg md:text-sm font-bold text-black truncate">{location}</span>
                            </div>
                            <ChevronDown className="w-5 h-5 text-zinc-400" />
                        </div>

                        {/* Dropdown - WHERE */}
                        {openDropdown === 'where' && (
                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="absolute top-[calc(100%+8px)] left-0 w-full md:w-[400px] bg-white rounded-3xl shadow-2xl p-6 z-50 animate-in fade-in slide-in-from-top-5 duration-200 border border-zinc-100 cursor-default"
                            >
                                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-4">Popular destinations</h3>
                                <div className="space-y-1">
                                    {['Dubai', 'Abu Dhabi', 'Sharjah'].map((city) => (
                                        <button
                                            key={city}
                                            onClick={(e) => { e.stopPropagation(); handleSelectLocation(city); }}
                                            className="flex items-center gap-4 w-full p-3 hover:bg-zinc-50 rounded-xl transition-colors group text-left"
                                        >
                                            <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center group-hover:bg-[#F0533F]/10 transition-colors">
                                                <Icons.MapPin className={`w-5 h-5 ${location === city ? 'text-[#F0533F]' : 'text-zinc-500 group-hover:text-[#F0533F]'}`} />
                                            </div>
                                            <span className={`font-semibold text-sm ${location === city ? 'text-[#F0533F]' : 'text-zinc-700'}`}>{city}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* When Input */}
                    <div
                        className={cn(
                            "relative cursor-pointer py-4 md:py-2 px-2 md:px-4 rounded-2xl md:rounded-full transition-all hover:bg-zinc-100/50 flex-1 border-b border-zinc-100 md:border-none",
                            openDropdown === 'when' && "bg-zinc-100/50"
                        )}
                        onClick={() => toggleDropdown('when')}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex flex-col">
                                <label className="text-[10px] md:text-xs font-bold text-zinc-400 uppercase tracking-wider mb-0.5">When</label>
                                <span className="text-lg md:text-sm font-bold text-black truncate">{date}</span>
                            </div>
                            <ChevronDown className="w-5 h-5 text-zinc-400" />
                        </div>

                        {/* Dropdown - WHEN */}
                        {openDropdown === 'when' && (
                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="absolute top-[calc(100%+8px)] left-0 md:left-1/2 md:-translate-x-1/2 w-full md:min-w-[650px] bg-white rounded-3xl shadow-2xl p-8 z-50 animate-in fade-in slide-in-from-top-5 duration-200 border border-zinc-100 flex flex-col md:flex-row gap-8 cursor-default"
                            >
                                <div className="flex-1">
                                    <div className="flex justify-between items-center mb-6">
                                        <button onClick={handlePrevMonth} className="p-2 hover:bg-zinc-100 rounded-full transition-colors"><ChevronLeft className="w-4 h-4" /></button>
                                        <span className="font-bold text-lg">{currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                                        <button onClick={handleNextMonth} className="p-2 hover:bg-zinc-100 rounded-full transition-colors"><ChevronRight className="w-4 h-4" /></button>
                                    </div>
                                    <div className="grid grid-cols-7 gap-1 text-center mb-3">
                                        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d, i) => <span key={i} className="text-xs font-semibold text-zinc-400">{d}</span>)}
                                    </div>
                                    <div className="grid grid-cols-7 gap-1 text-center">
                                        {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`} />)}
                                        {Array.from({ length: daysInMonth }).map((_, i) => {
                                            const d = i + 1;
                                            const isSelected = date !== "Anytime" && new Date(date + ", " + new Date().getFullYear()).getDate() === d && new Date(date + ", " + new Date().getFullYear()).getMonth() === currentMonth.getMonth();
                                            return (
                                                <button
                                                    key={i}
                                                    onClick={(e) => handleDateClick(e, d)}
                                                    className={`w-9 h-9 flex items-center justify-center text-sm font-medium rounded-full transition-all hover:bg-zinc-100 ${isSelected ? 'bg-[#F0533F] text-white hover:bg-[#F0533F]' : 'text-zinc-700'}`}
                                                >
                                                    {d}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                                <div className="w-px bg-zinc-100 hidden md:block"></div>
                                <div className="w-full md:w-56 text-left">
                                    <h3 className="text-sm font-bold text-black mb-4">Select time</h3>
                                    <div className="space-y-3">
                                        <div className="relative border border-zinc-200 rounded-xl p-3 flex justify-between items-center bg-white hover:border-zinc-300 transition-colors cursor-pointer group"
                                            onClick={(e) => { e.stopPropagation(); setActiveTimeSelect(activeTimeSelect === 'start' ? 'none' : 'start'); }}>
                                            <div className="flex items-center gap-3">
                                                <Clock className="w-4 h-4 text-zinc-400" />
                                                <div className="flex flex-col text-left">
                                                    <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wide">Start</span>
                                                    <span className="text-sm font-bold text-black">{startTime}</span>
                                                </div>
                                            </div>
                                            {activeTimeSelect === 'start' && (
                                                <div className="absolute top-full left-0 mt-2 w-full bg-white rounded-xl shadow-lg border border-zinc-100 max-h-40 overflow-y-auto z-50">
                                                    {times.map((t) => (
                                                        <button key={t} onClick={(e) => { e.stopPropagation(); setStartTime(t); setActiveTimeSelect('none'); setOpenDropdown('none'); }} className="w-full text-left px-4 py-2 hover:bg-zinc-50 text-sm">{t}</button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        {/* Simplified end time... */}
                                        <div className="relative border border-zinc-200 rounded-xl p-3 flex justify-between items-center bg-white hover:border-zinc-300 transition-colors cursor-pointer group"
                                            onClick={(e) => { e.stopPropagation(); setActiveTimeSelect(activeTimeSelect === 'end' ? 'none' : 'end'); }}>
                                            <div className="flex items-center gap-3">
                                                <Clock className="w-4 h-4 text-zinc-400" />
                                                <div className="flex flex-col text-left">
                                                    <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wide">End</span>
                                                    <span className="text-sm font-bold text-black">{endTime}</span>
                                                </div>
                                            </div>
                                            {activeTimeSelect === 'end' && (
                                                <div className="absolute top-full left-0 mt-2 w-full bg-white rounded-xl shadow-lg border border-zinc-100 max-h-40 overflow-y-auto z-50">
                                                    {times.map((t) => (
                                                        <button key={t} onClick={(e) => { e.stopPropagation(); setEndTime(t); setActiveTimeSelect('none'); setOpenDropdown('none'); }} className="w-full text-left px-4 py-2 hover:bg-zinc-50 text-sm">{t}</button>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Guests / Services Input */}
                    <div
                        className={cn(
                            "relative cursor-pointer py-4 md:py-2 px-2 md:px-4 rounded-2xl md:rounded-full transition-all hover:bg-zinc-100/50 flex-1 mb-4 md:mb-0",
                            (openDropdown === 'guests' || openDropdown === 'services') && "bg-zinc-100/50"
                        )}
                        onClick={() => toggleDropdown(activeTab === 'venue' ? 'guests' : 'services')}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex flex-col">
                                <label className="text-[10px] md:text-xs font-bold text-zinc-400 uppercase tracking-wider mb-0.5">
                                    {activeTab === 'venue' ? 'Guests' : 'Services'}
                                </label>
                                <span className="text-lg md:text-sm font-bold text-black truncate">
                                    {activeTab === 'venue' ? guests : service}
                                </span>
                            </div>
                            <ChevronDown className="w-5 h-5 text-zinc-400" />
                        </div>

                        {/* Dropdown - GUESTS/SERVICES */}
                        {openDropdown === 'guests' && (
                            <div
                                onClick={(e) => e.stopPropagation()}
                                className="absolute top-[calc(100%+8px)] right-0 w-full md:w-[550px] bg-white rounded-2xl shadow-2xl p-4 z-50 border border-zinc-100 cursor-default"
                            >
                                <div className="mb-6">
                                    <h3 className="text-lg font-bold text-black mb-1">Guest Count</h3>
                                    <p className="text-sm text-zinc-400 font-medium">Number of attendees</p>
                                </div>

                                <div className="mb-6">
                                    <input
                                        type="text"
                                        value={guests}
                                        onChange={(e) => setGuests(e.target.value)}
                                        placeholder="10"
                                        className="w-full px-6 py-4 rounded-xl border border-zinc-200 focus:outline-none focus:border-[#F0533F] text-black font-bold"
                                    />
                                </div>

                                <div>
                                    <h4 className="text-sm font-bold text-zinc-400 mb-4">Quick select</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {['1-10', '10-20', '20-50', '50-100', '100-200', '200+'].map((range) => (
                                            <button
                                                key={range}
                                                onClick={(e) => { e.stopPropagation(); handleSelectGuestCount(range); }}
                                                className={cn(
                                                    "px-5 py-2.5 rounded-xl text-sm font-bold transition-all",
                                                    guests === range
                                                        ? "bg-[#F0533F] text-white shadow-md"
                                                        : "bg-[#F2F4F7] text-black hover:bg-zinc-200"
                                                )}
                                            >
                                                {range}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {openDropdown === 'services' && (
                            <div className="absolute top-[calc(100%+8px)] right-0 w-full md:w-[380px] bg-white rounded-[2.5rem] shadow-2xl p-4 z-50 border border-zinc-100 overflow-hidden">
                                <div className="py-2 flex flex-col gap-1">
                                    {['Entertainment', 'Production & AV', 'Rentals', 'Decor & Design', 'Photo & Video'].map((item) => (
                                        <button key={item} onClick={(e) => { e.stopPropagation(); setService(item); setOpenDropdown('none'); }}
                                            className="w-full text-left px-6 py-3 hover:bg-zinc-50 transition-colors rounded-xl flex justify-between items-center font-semibold">
                                            {item}
                                            {service === item && <Check className="w-5 h-5 text-[#F0533F]" />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Search Button */}
                <div className="md:pl-2">
                    <Link href="/search" className="bg-[#F0533F] hover:bg-[#ff4449] text-white w-full md:w-auto px-10 py-4 rounded-2xl md:rounded-full transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 font-bold text-lg whitespace-nowrap">
                        <Search className="w-5 h-5 stroke-[2.5px]" />
                        Search
                    </Link>
                </div>
            </div>
        </div>
    );
}
