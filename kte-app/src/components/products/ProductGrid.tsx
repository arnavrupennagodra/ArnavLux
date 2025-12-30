"use client";

import { Product } from "@/types/product";
import ProductCard from "./ProductCard";
import { motion, AnimatePresence } from "framer-motion";

export interface ProductGridProps {
    products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
    if (products.length === 0) {
        return (
            <div className="flex min-h-[400px] w-full flex-col items-center justify-center text-center">
                <h3 className="text-3xl font-playfair font-medium text-white mb-2 tracking-wide">VOID DETECTED</h3>
                <p className="text-neutral-500 font-inter font-light tracking-wide uppercase text-sm">No artifacts match your query protocol.</p>
            </div>
        );
    }

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 gap-y-12 gap-x-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
            <AnimatePresence mode="popLayout">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </AnimatePresence>
        </motion.div>
    );
}
