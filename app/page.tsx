"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import Banner from "@/components/Banner";
import { Icons } from "@/components/Icons";
import { CheckCircle2 } from "lucide-react";
import FeaturedVenues from "@/components/FeaturedVenues";
import TrustedVendors from "@/components/TrustedVendors";
import PathToVenue from "@/components/PathToVenue";
import Testimonials from "@/components/Testimonials";
import Destinations from "@/components/Destinations";
import VenueTypeSlider from "@/components/VenueTypeSlider";

export default function Home() {

  const [activeCategory, setActiveCategory] = useState("photo");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <Banner />

        {/* Categories Section (Updated to match reference) */}
        <section className="py-20 md:py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-4xl mx-auto mb-12 md:mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-black mb-6 tracking-tight">Find The Best Venue For Any Occasion</h2>
              <p className="text-black text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
                Explore venues by category, from timeless ballrooms and rooftops with a view to modern studios and outdoor gardens, discover spaces designed to inspire unforgettable experiences.
              </p>
            </div>

            <VenueTypeSlider />
          </div>
        </section>

        {/* Featured Venues Section */}
        <FeaturedVenues />

        {/* Trusted Vendors Section */}
        <TrustedVendors />

        {/* Path to Venue Section */}
        <PathToVenue />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Destinations Section */}
        <Destinations />


      </main>

      <Footer />
    </div>
  );
}
