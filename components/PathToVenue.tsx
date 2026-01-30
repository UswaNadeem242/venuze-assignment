"use client";
import PathIcon from "@/public/assets/icon/pathicon";
import Image from "next/image";
import image1 from "@/public/assets/image/9.png";
import image2 from "@/public/assets/image/10.png";
import image3 from "@/public/assets/image/11.png";
import image4 from "@/public/assets/image/12.png";
export default function PathToVenue() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">

                {/* Header */}
                <div className="text-center max-w-4xl mx-auto mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-black mb-6">
                        Your Path to the Perfect Venue
                    </h2>
                    <p className="text-black text-base md:text-lg leading-relaxed">
                        Planning an event, production, or gathering shouldn’t feel complicated. Our streamlined process connects you with the right venues and trusted professionals, taking the stress out of logistics so you can focus on what matters most  making it a success.

                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-10 gap-16 lg:gap-8 items-center">
                    <div className="hidden lg:block lg:col-span-2" />
                    {/* Left: Image Collage */}
                    <div className="lg:col-span-3 relative w-full max-w-md mx-auto lg:mx-0 py-12">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative aspect-square md:h-40 rounded-2xl md:rounded-3xl overflow-hidden mt-8 md:mt-12 bg-zinc-100">
                                <Image
                                    src={image1}
                                    alt="Venue 1"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="relative aspect-square md:h-40 rounded-2xl md:rounded-3xl overflow-hidden bg-zinc-100">
                                <Image
                                    src={image2}
                                    alt="Venue 2"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="relative aspect-square md:h-40 rounded-2xl md:rounded-3xl overflow-hidden bg-zinc-100">
                                <Image
                                    src={image3}
                                    alt="Venue 3"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="relative aspect-square md:h-40 rounded-2xl md:rounded-3xl overflow-hidden -mt-8 md:-mt-12 bg-zinc-100">
                                <Image
                                    src={image4}
                                    alt="Venue 4"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>

                        {/* Central Icon Overlay */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center shadow-2xl z-20">
                            <PathIcon className="w-10 h-10 md:w-12 md:h-12" />
                        </div>
                    </div>

                    {/* Right: Timeline Process */}
                    <div className="w-full lg:col-span-5 space-y-10 md:space-y-12 py-4">
                        {/* Step 1 */}
                        <div className="flex gap-5 md:gap-6 relative">
                            {/* Line */}
                            <div className="absolute left-[22px] md:left-[23px] top-12 bottom-[-40px] md:bottom-[-48px] w-[2px] border-l-2 border-dotted border-zinc-200" />

                            <div className="flex-shrink-0">
                                <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#F0533F] flex items-center justify-center text-white font-bold text-base md:text-lg shadow-lg shadow-orange-200">
                                    1
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg md:text-xl font-bold text-black mb-2">Search & filter</h3>
                                <p className="text-black leading-relaxed text-sm md:text-base opacity-80">
                                    Browse our curated collection of venues and event professionals. Use smart filters, high-quality visuals, and authentic reviews to find options that fit your needs, style, and budget.
                                </p>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="flex gap-5 md:gap-6 relative">
                            {/* Line */}
                            <div className="absolute left-[22px] md:left-[23px] top-12 bottom-[-40px] md:bottom-[-48px] w-[2px] border-l-2 border-dotted border-zinc-200" />

                            <div className="flex-shrink-0">
                                <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#FA752F] flex items-center justify-center text-white font-bold text-base md:text-lg shadow-lg shadow-orange-200">
                                    2
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg md:text-xl font-bold text-black mb-2">Compare & message</h3>
                                <p className="text-black leading-relaxed text-sm md:text-base opacity-80">
                                    Communicate directly with venue hosts and service providers. Request tailored quotes, discuss requirements, and design every detail of your event or project with confidence.
                                </p>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="flex gap-5 md:gap-6">
                            <div className="flex-shrink-0">
                                <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#FA752F] flex items-center justify-center text-white font-bold text-base md:text-lg shadow-lg shadow-orange-200">
                                    3
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg md:text-xl font-bold text-black mb-2">Book & add services</h3>
                                <p className="text-black leading-relaxed text-sm md:text-base opacity-80">
                                    Secure your choices with ease through our protected booking system. With clear agreements, secure payments, and ongoing support, you can move forward knowing everything is handled.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section >
    );
}
