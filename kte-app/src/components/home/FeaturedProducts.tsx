"use client";

import { Product } from "@/types/product";
import ProductCard from "@/components/products/ProductCard";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

interface FeaturedProductsProps {
    products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
    // Show only first 4 items
    const featured = products.slice(0, 4);

    return (
        <section className="container mx-auto py-32 px-4">
            <div className="mb-16 flex items-end justify-between">
                <div className="max-w-2xl">
                    <h2 className="text-4xl md:text-5xl font-playfair font-medium text-white mb-6">Curated Selections</h2>
                    <p className="text-neutral-400 font-light text-lg">
                        Discover the pieces defining this season's silhouette.
                    </p>
                </div>
                <Link
                    href="/products"
                    className="hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white hover:text-primary transition-colors sm:flex"
                >
                    View All <ArrowRight className="h-4 w-4" />
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {featured.map((product, index) => (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <ProductCard product={product} />
                    </motion.div>
                ))}
            </div>

            <div className="mt-16 flex justify-center sm:hidden">
                <Link
                    href="/products"
                    className="inline-flex items-center gap-2 border border-white/20 px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-white/10"
                >
                    View All <ArrowRight className="h-4 w-4" />
                </Link>
            </div>
        </section>
    );
}
