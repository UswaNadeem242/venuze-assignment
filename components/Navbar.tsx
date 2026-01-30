"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Search, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Icons } from "./Icons";
import CompactSearchBar from "./CompactSearchBar";
import Image from "next/image";
import logo from "@/public/assets/image/logo.png";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();
    const isSearchPage = pathname === "/search";

    const [isScrolled, setIsScrolled] = useState(false);
    const [showCompactSearch, setShowCompactSearch] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        if (isSearchPage) {
            setIsScrolled(true);
            setShowCompactSearch(true);
            return;
        }

        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }

            if (window.scrollY > 300) {
                setShowCompactSearch(true);
            } else {
                setShowCompactSearch(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-white shadow-sm py-3"
                    : "bg-transparent py-5"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between relative">
                {/* Logo Section */}
                <Link href="/" className="flex items-center gap-2 z-50 shrink-0">
                    <Image src={logo} alt="Venuze" className="h-8 w-auto object-contain" priority />
                    <h3 className={cn(
                        "text-2xl font-bold",
                        isScrolled ? "text-black" : "text-white"
                    )}>venuze</h3>
                </Link>

                {/* Desktop Center Section (Search Bar) */}
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-full max-w-[500px]">
                    <AnimatePresence mode="wait">
                        {showCompactSearch && (
                            <motion.div
                                key="search"
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                className="flex justify-center"
                            >
                                <CompactSearchBar />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-3 z-50">
                    <div className="hidden md:flex items-center gap-6 mr-2">
                        {/* <button className={cn(
                            "flex items-center gap-1.5 text-sm font-bold transition-colors hover:text-[#F0533F]",
                            isScrolled ? "text-zinc-800" : "text-white"
                        )}>
                            Add your listing
                            <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                        </button> */}
                        <button className={cn(
                            "flex items-center gap-1.5 text-sm font-bold transition-colors hover:text-[#F0533F]",
                            isScrolled ? "text-zinc-800" : "text-white"
                        )}>
                            <span>EN</span>
                            <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                        </button>
                    </div>

                    <button className="w-10 h-10 flex items-center justify-center rounded-full border border-zinc-200 md:block hidden bg-white shadow-sm hover:shadow-md transition-all">
                        <div className="flex flex-col gap-1 items-center justify-center">
                            <div className="w-4 h-[1.5px] bg-zinc-600 rounded-full" />
                            <div className="w-4 h-[1.5px] bg-zinc-600 rounded-full" />
                            <div className="w-4 h-[1.5px] bg-zinc-600 rounded-full" />
                        </div>
                    </button>

                    <button
                        className="md:hidden"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? (
                            <X className="w-6 h-6 text-foreground" />
                        ) : (
                            <Menu className="w-6 h-6 text-foreground" />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-0 left-0 right-0 bg-white shadow-lg p-4 pt-24 md:hidden flex flex-col gap-4 h-screen"
                        >
                            {/* ... existing mobile menu items ... */}
                            {["Venues", "Blog", "About Us", "Contact"].map((item) => (
                                <Link
                                    key={item}
                                    href="#"
                                    className="text-lg font-medium text-zinc-800 py-2 border-b border-zinc-100"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {item}
                                </Link>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
}
