"use client";

import { useHistory } from "@/context/HistoryContext";
import ProductCard from "./ProductCard";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function RecentlyViewed() {
    const { recentlyViewed } = useHistory();
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = direction === "left" ? -400 : 400;
            current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    };

    if (recentlyViewed.length === 0) return null;

    return (
        <section className="py-20 border-t border-white/10">
            <div className="container mx-auto px-4">
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-playfair font-medium text-white mb-2">Recently Viewed</h2>
                        <p className="text-neutral-500 font-light">Continue your journey where you left off</p>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={() => scroll("left")}
                            className="p-3 border border-white/10 text-white hover:bg-white hover:text-black transition-colors rounded-full"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className="p-3 border border-white/10 text-white hover:bg-white hover:text-black transition-colors rounded-full"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div
                    ref={scrollRef}
                    className="flex gap-8 overflow-x-auto pb-4 scrollbar-hide snap-x"
                >
                    {recentlyViewed.map((product) => (
                        <div key={product.id} className="min-w-[280px] md:min-w-[320px] snap-start">
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
