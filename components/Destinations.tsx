"use client";

import Image from "next/image";

const destinations = [
    {
        id: 1,
        name: "New York, USA",
        venueCount: "25 Venues",
        description: "Crowded energy, modern Venue",
        popular: "Rooftop",
        price: "From $50 per hour",
        image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=600&fit=crop"
    },
    {
        id: 2,
        name: "London, UK",
        venueCount: "180 Venues",
        description: "Coastal energy, modern Venue",
        popular: "Rooftop",
        price: "From $50 per hour",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=600&fit=crop"
    },
    {
        id: 3,
        name: "Dubai, UAE",
        venueCount: "17 Venues",
        description: "Coastal energy, modern Venue",
        popular: "Rooftop",
        price: "From $50 per hour",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop"
    },
];

export default function Destinations() {
    return (
        <section className="py-44 bg-white">
            <div className="container mx-auto px-4">

                {/* Header */}
                <div className="text-center max-w-4xl mx-auto mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-black mb-3">
                        Discover Exceptional Destinations Across the Region
                    </h2>
                    <p className="text-black text-base">
                        From cosmopolitan cityscapes to cultural treasures, explore where celebrations come alive with local flavor.
                    </p>
                </div>

                {/* Destinations Grid */}
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                    {destinations.map((destination) => (
                        <div
                            key={destination.id}
                            className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                        >
                            {/* Image */}
                            <div className="relative h-96">
                                <Image
                                    src={destination.image}
                                    alt={destination.name}
                                    fill
                                    className="object-cover"
                                />
                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                                {/* Venue Count Badge */}
                                <div className="absolute top-4 left-4 bg-black/50 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                                    {destination.venueCount}
                                </div>

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <h3 className="text-2xl font-bold mb-2">
                                        {destination.name}
                                    </h3>
                                    <p className="text-sm text-white/90 mb-1">
                                        {destination.description}
                                    </p>
                                    <div className="flex justify-between">
                                        <p className="text-sm text-white/90 mb-1">
                                            Popular: {destination.popular}
                                        </p>
                                        <p className="text-sm font-semibold text-white">
                                            {destination.price}
                                        </p>
                                    </div>

                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
