
import banner from "@/public/assets/image/banner.png";
import image1 from '@/public/assets/image/1.png';
import image2 from '@/public/assets/image/2.png';
import image3 from '@/public/assets/image/3.png';
import image4 from '@/public/assets/image/4.png';
import image5 from '@/public/assets/image/5.png';
import image6 from "@/public/assets/image/6.png";
import image7 from "@/public/assets/image/7.png";
import image8 from "@/public/assets/image/8.png";
export interface Venue {
    id: string;
    title: string;
    description: string;
    price: number;
    rating: number;
    location: string;
    image: string;
    coordinates: [number, number]; // [lat, lng]
    guests: number;
}

export const VENUES: Venue[] = [
    {
        id: "1",
        title: "Grandballroom Luxury",
        description: "A magnificent ballroom perfect for grand weddings and corporate galas.",
        price: 5000,
        rating: 4.9,
        location: "Downtown, Metro City",
        image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2698&auto=format&fit=crop",
        coordinates: [40.7128, -74.0060],
        guests: 500
    },
    {
        id: "2",
        title: "Seaside Sunset Pavilion",
        description: "Experience breathtaking sunsets at this open-air pavilion by the sea.",
        price: 3500,
        rating: 4.7,
        location: "Coastal Bay, Beachside",
        image: "https://images.unsplash.com/photo-1544124499-58912cbddad9?q=80&w=2574&auto=format&fit=crop",
        coordinates: [40.7228, -74.0160],
        guests: 200
    },
    {
        id: "3",
        title: "Historic Garden Estate",
        description: "Step back in time in this beautifully preserved historic estate with lush gardens.",
        price: 4200,
        rating: 4.8,
        location: "Heritage District",
        image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc6?q=80&w=2679&auto=format&fit=crop",
        coordinates: [40.7328, -74.0260],
        guests: 150
    },
    {
        id: "4",
        title: "Modern Skyline Loft",
        description: "Chic and modern loft with panoramic views of the city skyline.",
        price: 2800,
        rating: 4.6,
        location: "Uptown, City Center",
        image: "https://images.unsplash.com/photo-1519225468359-2996bc0108fa?q=80&w=2670&auto=format&fit=crop",
        coordinates: [40.7428, -73.9960],
        guests: 100
    },
    {
        id: "5",
        title: "Rustic Barn Retreat",
        description: "Cozy and charming barn setting for intimate gatherings and rustic weddings.",
        price: 2200,
        rating: 4.5,
        location: "Countryside, Valley",
        image: "https://images.unsplash.com/photo-1510076857177-7470076d4098?q=80&w=2672&auto=format&fit=crop",
        coordinates: [40.7528, -74.0360],
        guests: 120
    },
    {
        id: "6",
        title: "Crystal Lake Banquet",
        description: "Elegant banquet hall overlooking the serene Crystal Lake.",
        price: 3800,
        rating: 4.7,
        location: "Lake District",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2669&auto=format&fit=crop",
        coordinates: [40.7628, -73.9860],
        guests: 300
    }
];


export const footerLinks = [
    {
        title: "Venuze",
        links: ["About", "News", "Investors"]
    },
    {
        title: "Support",
        links: ["List your venue", "Listing your venue", "Help center", "FAQ"]
    },
    {
        title: "Explore",
        links: ["Venue type", "Venue features", "Service options", "Locations"]
    },
    {
        title: "Legal & Privacy",
        links: ["Terms of service", "Payment & refund policy", "GDPR agreement", "Vendor agreement"]
    }
];


export const mockVenues = [
    {
        id: 1,
        title: "High-Spec Room in Trendy Home Clapham/ Stockwell",
        location: "London, SW9",
        price: "$280",
        rating: 4.8,
        images: [banner, banner, banner],
        isVerified: true,
        capacity: "123",
        size: "123 Sq ft",
        type: "photo",
        parking: true,
    },
    {
        id: 2,
        title: "Downtown Loft with Natural Light",
        location: "New York, USA",
        price: "$90",
        rating: 4.9,
        images: [banner, banner],
        isVerified: true,
        capacity: "50",
        size: "2000 Sq ft",
        type: "apartment",
        parking: false,
    },
    {
        id: 3,
        title: "Modern Minimalist Studio",
        location: "Dubai, UAE",
        price: "$150",
        rating: 4.7,
        images: [banner, banner, banner],
        isVerified: false,
        capacity: "25",
        size: "800 Sq ft",
        type: "photo",
        parking: true,
    },
    {
        id: 4,
        title: "Industrial Warehouse Space",
        location: "Berlin, DE",
        price: "$200",
        rating: 4.6,
        images: [banner],
        isVerified: true,
        capacity: "500",
        size: "10000 Sq ft",
        type: "warehouse",
        parking: true,
    },
    {
        id: 5,
        title: "Classic Photo Studio",
        location: "London, UK",
        price: "$60",
        rating: 4.5,
        images: [banner, banner],
        isVerified: true,
        capacity: "10",
        size: "500 Sq ft",
        type: "photo",
        parking: false,
    },
    {
        id: 6,
        title: "Luxury Event Hall",
        location: "Paris, FR",
        price: "$1000",
        rating: 5.0,
        images: [banner, banner, banner],
        isVerified: true,
        capacity: "200",
        size: "5000 Sq ft",
        type: "meeting",
        parking: true,
    }
];

export const venueTypes = [
    {
        id: 1,
        title: "Celebration Venues",
        count: 37,
        image: image1,
    },
    {
        id: 2,
        title: "Private Party Venues",
        count: 37,
        image: image2,
    },
    {
        id: 3,
        title: "Corporate Meetings",
        count: 37,
        image: image3,
    },
    {
        id: 4,
        title: "Creative Studios",
        count: 37,
        image: image4,
    },
    {
        id: 5,
        title: "Wedding Halls",
        count: 24,
        image: image5,
    }
];

// Mock Data for Featured Venues
export const featuredVenues = [
    {
        id: 1,
        title: "High-Spec Room in Trendy Home Clapham/ Stockwell",
        location: "London, SW1",
        price: 50,
        rating: 4.9,
        reviews: 380,
        capacity: "30+",
        size: "3,000 sq ft",
        parking: "Free parking",
        images: [
            "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop"
        ],
        verified: true
    },
    {
        id: 2,
        title: "Modern Studio with Natural Light",
        location: "New York, NY",
        price: 75,
        rating: 4.8,
        reviews: 210,
        capacity: "50+",
        size: "2,500 sq ft",
        parking: "Paid parking",
        images: [
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop",
        ],
        verified: true
    },
    {
        id: 3,
        title: "Luxury Rooftop Terrace",
        location: "Dubai, UAE",
        price: 150,
        rating: 5.0,
        reviews: 120,
        capacity: "100+",
        size: "5,000 sq ft",
        parking: "Valet parking",
        images: [
            "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop"
        ],
        verified: true
    },
    {
        id: 4,
        title: "Elegant Ballroom for Events",
        location: "Paris, France",
        price: 200,
        rating: 4.7,
        reviews: 95,
        capacity: "250+",
        size: "8,000 sq ft",
        parking: "Free parking",
        images: [
            "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop"
        ],
        verified: true
    },
    {
        id: 5,
        title: "Elegant Ballroom for Events",
        location: "Paris, France",
        price: 200,
        rating: 4.7,
        reviews: 95,
        capacity: "250+",
        size: "8,000 sq ft",
        parking: "Free parking",
        images: [
            "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop"
        ],
        verified: true
    }
];

export const vendorCategories = [
    {
        title: "Caterers",
        image: image5
    },
    {
        title: "Decorators",
        image: image6
    },
    {
        title: "Photographers",
        image: image7
    },
    {
        title: "Entertainment",
        image: image8
    }, {
        title: "Photographers",
        image: image7
    },
    {
        title: "Caterers",
        image: image5
    },
];