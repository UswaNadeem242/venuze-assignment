"use client";

import { Venue } from "@/data/mockData";
import { Icons } from "@/components/Icons";

interface MapProps {
    venues: Venue[];
}

export default function Map({ venues }: MapProps) {
    return (
        <div className="w-full h-full min-h-[400px] z-0 bg-zinc-100 flex items-center justify-center relative overflow-hidden group">
            {/* Fallback Map Visual */}
            <div className="absolute inset-0 bg-[url('https://maps.wikimedia.org/img/osm-intl,12,40.7128,-74.0060,500x500.png')] bg-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-500" />

            <div className="relative z-10 bg-white/90 backdrop-blur p-6 rounded-xl shadow-lg max-w-sm text-center">
                <div className="flex justify-center mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                        <Icons.MapPin className="w-6 h-6" />
                    </div>
                </div>
                <h3 className="font-bold text-lg mb-2">Interactive Map</h3>
                <p className="text-zinc-500 text-sm mb-4">
                    We've located {venues.length} premium venues in this area.
                </p>
                <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors pointer-events-none">
                    View {venues.length} Locations
                </button>
            </div>

            {/* Mock Pins */}
            {venues.map((venue, i) => (
                <div
                    key={venue.id}
                    className="absolute w-3 h-3 bg-primary rounded-full border-2 border-white shadow-md animate-pulse"
                    style={{
                        top: `${30 + (i * 15) % 60}%`,
                        left: `${20 + (i * 20) % 70}%`
                    }}
                />
            ))}
        </div>
    );
}
