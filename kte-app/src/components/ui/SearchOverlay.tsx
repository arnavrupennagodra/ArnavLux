"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import Link from "next/link";
import { Product } from "@/types/product";
import Image from "next/image";

interface SearchOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<Product[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);

    // Auto-focus input when opened
    useEffect(() => {
        if (isOpen && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isOpen]);

    // Handle Escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    // Search Logic
    useEffect(() => {
        if (!query.trim()) {
            setResults([]);
            return;
        }

        const lowerQuery = query.toLowerCase();
        const filtered = products.filter(product =>
            product.name.toLowerCase().includes(lowerQuery) ||
            product.category.toLowerCase().includes(lowerQuery) ||
            product.description.toLowerCase().includes(lowerQuery)
        ).slice(0, 6); // Limit to 6 results

        setResults(filtered);
    }, [query]);

    // Clear and close when navigating
    const handleNavigate = () => {
        setQuery("");
        setResults([]);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-start justify-center pt-24 px-4 bg-black/90 backdrop-blur-2xl">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="w-full max-w-3xl relative z-10"
                    >
                        {/* Search Bar */}
                        <div className="relative group">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6 group-focus-within:text-white transition-colors" />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search products, collections, styles..."
                                className="w-full bg-white/10 border border-white/10 rounded-2xl py-6 pl-16 pr-16 text-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-white/30 focus:bg-white/15 transition-all"
                            />
                            {query && (
                                <button
                                    onClick={() => setQuery("")}
                                    className="absolute right-16 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            )}
                            <button
                                onClick={onClose}
                                className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white p-1 bg-white/5 rounded-full"
                            >
                                <span className="sr-only">Close</span>
                                <kbd className="hidden sm:inline-block text-[10px] uppercase font-mono tracking-wider">ESC</kbd>
                                <X className="sm:hidden w-4 h-4" />
                            </button>
                        </div>

                        {/* Dropdown Results */}
                        {query && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-4 bg-black/50 border border-white/10 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-md"
                            >
                                {results.length > 0 ? (
                                    <div className="divide-y divide-white/5">
                                        <div className="p-3 text-xs font-inter uppercase tracking-widest text-gray-500 bg-white/5">Products</div>
                                        {results.map((product) => (
                                            <Link
                                                key={product.id}
                                                href={`/products/${product.id}`}
                                                onClick={handleNavigate}
                                                className="flex items-center gap-4 p-4 hover:bg-white/10 transition-colors group"
                                            >
                                                <div className="relative w-12 h-12 bg-gray-800 rounded overflow-hidden flex-shrink-0">
                                                    <Image
                                                        src={product.image}
                                                        alt={product.name}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="text-white font-medium group-hover:text-primary transition-colors">{product.name}</h4>
                                                    <p className="text-sm text-gray-400">${product.price.toLocaleString()}</p>
                                                </div>
                                                <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
                                            </Link>
                                        ))}
                                        <Link
                                            href={`/products?q=${query}`}
                                            onClick={handleNavigate}
                                            className="block p-4 text-center text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                                        >
                                            View all results for "{query}"
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="p-12 text-center">
                                        <p className="text-gray-400">No results found for "{query}"</p>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
