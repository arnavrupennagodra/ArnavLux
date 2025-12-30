"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductGrid } from "@/components/products/ProductGrid";
import { products as initialProducts } from "@/data/products";
import { Category } from "@/types/product";
import { motion } from "framer-motion";

const CATEGORIES: (Category | "All")[] = ["All", "T-Shirts", "Shirts", "Suits", "Pants", "Footwear", "Accessories", "Outerwear"];

function ProductHeader() {
    const searchParams = useSearchParams();
    const sort = searchParams.get("sort");

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16 text-center"
        >
            <h1 className="text-5xl md:text-7xl font-playfair font-medium text-white mb-6">
                {sort === "new" ? "New Arrivals" :
                    sort === "best" ? "Best Sellers" :
                        "The Collection"}
            </h1>
            <p className="max-w-xl mx-auto text-neutral-400 font-light text-lg">
                {sort === "new" ? "Fresh from the atelier. The latest expressions of ARNVLUX aesthetics." :
                    sort === "best" ? "Our most coveted pieces, chosen by the discerning." :
                        "Explore our distinct lines of luxury tailored for the modern connoisseur."}
            </p>
        </motion.div>
    );
}

import dynamic from "next/dynamic";
import { LayoutGrid, Box } from "lucide-react";

// Dynamic import for the 3D grid
const HolographicGrid = dynamic(() => import("@/components/products/HolographicGrid").then((mod) => mod.HolographicGrid), { ssr: false });

function ProductContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get("q")?.toLowerCase() || "";
    const [selectedCategory, setSelectedCategory] = useState<Category | "T-Shirts" | "All">("All");
    const sort = searchParams.get("sort"); // 'new' | 'best'
    const [viewMode, setViewMode] = useState<"grid" | "holo">("grid");

    // If searching or sorting, or specific category selected (other than 'All'), show Grid
    // But user wants "SECTION OF ... THEN SECTION OF ..." 
    // So if 'All' is selected and NO sort/query, we show sections.
    const showSections = selectedCategory === "All" && !query && !sort;

    const getFilteredProducts = () => {
        let filtered = initialProducts.filter((product) => {
            const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
            const matchesSearch = product.name.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query);
            return matchesCategory && matchesSearch;
        });

        if (sort === "new") {
            filtered = [...filtered].reverse();
        } else if (sort === "best") {
            filtered = [...filtered].sort((a, b) => b.rating - a.rating);
        }
        return filtered;
    };

    // Combine products for Holo mode if needed, or use filtered
    const displayProducts = getFilteredProducts();

    return (
        <div className="flex flex-col gap-12">
            {/* Controls Bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 sticky top-24 z-30 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-white/5 shadow-2xl">

                {/* Visual View Toggle */}
                <div className="flex items-center gap-2 bg-white/5 p-1 rounded-lg border border-white/5">
                    <button
                        onClick={() => setViewMode("grid")}
                        className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-300 ${viewMode === "grid" ? "bg-primary text-black shadow-lg shadow-primary/25" : "text-neutral-400 hover:text-white"
                            }`}
                    >
                        <LayoutGrid size={16} />
                        <span className="text-xs font-bold uppercase tracking-wider">Grid</span>
                    </button>
                    <button
                        onClick={() => setViewMode("holo")}
                        className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-300 ${viewMode === "holo" ? "bg-primary text-black shadow-lg shadow-primary/25" : "text-neutral-400 hover:text-white"
                            }`}
                    >
                        <Box size={16} />
                        <span className="text-xs font-bold uppercase tracking-wider">Holo Deck</span>
                    </button>
                    {viewMode === "holo" && (
                        <span className="ml-2 text-[10px] text-primary animate-pulse font-mono hidden md:inline-block">
                            ● 3D ENVIRONMENT ACTIVE
                        </span>
                    )}
                </div>

                {/* Categories */}
                {viewMode === "grid" && (
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat as any)}
                                className={`text-[10px] md:text-xs tracking-widest uppercase transition-all duration-300 ${selectedCategory === cat
                                    ? "text-primary border-b border-primary pb-1 font-bold"
                                    : "text-neutral-500 hover:text-white"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex-1 min-h-[50vh]">
                {viewMode === "holo" ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-[80vh] border border-primary/20 rounded-2xl overflow-hidden relative"
                    >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,136,0.05),transparent)] pointer-events-none" />
                        <HolographicGrid items={displayProducts.length > 0 ? displayProducts : initialProducts} />
                    </motion.div>
                ) : (
                    showSections ? (
                        <div className="space-y-32">
                            {CATEGORIES.filter(c => c !== "All").map((cat) => {
                                const catName = cat as Category;
                                const catProducts = initialProducts.filter(p => p.category === catName).slice(0, 4);

                                if (catProducts.length === 0) return null;

                                return (
                                    <section key={cat} className="space-y-8">
                                        <div className="flex items-end justify-between border-b border-white/10 pb-4">
                                            <h2 className="text-3xl md:text-4xl font-playfair text-white">{cat}</h2>
                                            <button
                                                onClick={() => setSelectedCategory(catName)}
                                                className="text-xs font-bold uppercase tracking-widest text-primary hover:text-white transition-colors"
                                            >
                                                View All {cat}
                                            </button>
                                        </div>
                                        <ProductGrid products={catProducts} />
                                    </section>
                                );
                            })}
                        </div>
                    ) : (
                        <>
                            {query && (
                                <div className="mb-12 text-center">
                                    <p className="text-neutral-400 font-light">
                                        Search results for <span className="text-white">"{query}"</span>
                                    </p>
                                </div>
                            )}
                            <ProductGrid products={getFilteredProducts()} />
                        </>
                    )
                )}
            </div>
        </div>
    );
}

export default function ProductsPage() {
    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-primary selection:text-black">
            <Header />

            <main className="container mx-auto flex-1 px-4 pt-32 pb-20">
                <Suspense fallback={<div className="h-20" />}>
                    <ProductHeader />
                </Suspense>

                <Suspense fallback={<div className="text-center py-20 text-neutral-500">Loading collections...</div>}>
                    <ProductContent />
                </Suspense>
            </main>

            <Footer />
        </div>
    );
}
