"use client";

import { Facebook, Instagram, Twitter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/public/assets/image/logo.png";
import { footerLinks } from "@/data/mockData";

export default function Footer() {
    // Footer links data


    return (
        <footer className="relative pt-32 md:pt-40">
            {/* CTA Banner - Absolutely Positioned */}
            <div className="absolute -top-20  left-0 right-0 px-6">
                <div className="container mx-auto max-w-7xl">
                    <div className="bg-gradient-to-r from-[#FF7A7F] to-[#FFA94D] rounded-3xl p-10 flex items-center justify-between shadow-2xl">
                        {/* Left: Text & Button */}
                        <div className="max-w-md">
                            <h2 className="text-4xl font-bold text-white mb-3">
                                Turn Your Venue into a Destination
                            </h2>
                            <p className="text-white/90 text-sm mb-6">
                                List your space on Venuze and unlock new revenue opportunities. Reach clients looking for venues just like yours.
                            </p>
                            <button className="bg-black text-white px-6 py-3 rounded-lg font-semibold text-sm hover:bg-zinc-800 transition-colors">
                                List Your Venue
                            </button>
                        </div>

                        {/* Right: Placeholder for illustration */}
                        <div className="hidden md:block w-56 h-40 shrink-0">
                            {/* Add your illustration here */}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer with Rounded Top Corners */}
            <div className="bg-black text-white pt-48 pb-10 md:py-20 px-6 rounded-t-[3rem]">
                <div className="container mx-auto max-w-7xl">
                    {/* Top: Logo & Tagline */}
                    <div className="flex items-start gap-3 mb-8">
                        <Image
                            src={logo}
                            alt="Venuze Logo"
                            width={70}
                            height={50}
                            className="object-contain"
                        />
                        <p className="text-white text-2xl leading-relaxed max-w-lg">
                            Make it memorable—book the perfect venue and the pros who make it shine.                        </p>
                    </div>

                    {/* Bottom: Links and Contact Form */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
                        {/* Middle: 4 Columns */}
                        <div className="md:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
                            {footerLinks?.map((column, index) => (
                                <div key={index}>
                                    <h3 className="font-semibold text-[#A6A6A6] text-2xl mb-3">{column.title}</h3>
                                    <ul className="space-y-2 text-white/60">
                                        {column.links.map((link, linkIndex) => (
                                            <li key={linkIndex}>
                                                <Link href="#" className="text-white text-lg hover:text-white/80 transition-colors">
                                                    {link}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        {/* Right: Get in Touch */}
                        <div className="md:col-span-3">
                            <h3 className="font-semibold text-white mb-3">Get in Touch</h3>
                            <form className="space-y-3">
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    className="w-full bg-zinc-900 border-none rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-zinc-700"
                                />
                                <textarea
                                    placeholder="Message"
                                    rows={3}
                                    className="w-full bg-zinc-900 border-none rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-zinc-700 resize-none"
                                />
                                <button
                                    type="submit"
                                    className="bg-[#F0533F]   hover:bg-[#FF4A4F] text-white font-semibold py-2.5 px-8 rounded-lg text-sm transition-colors"
                                >
                                    Send
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Bottom: Social & Copyright */}
                    <div className="flex items-center justify-between pt-6 border-t border-zinc-900">
                        {/* Social Icons */}
                        <div className="flex items-center gap-3">
                            <a href="#" className="text-white hover:text-white/70 transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-white hover:text-white/70 transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-white hover:text-white/70 transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>

                        {/* Copyright */}
                        <p className="text-white/40 text-xs">
                            © 2025 Venuze. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
