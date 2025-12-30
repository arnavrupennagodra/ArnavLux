"use client";

import { Product } from "@/types/product";
import { products } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";
import { motion } from "framer-motion";

interface RelatedProductsProps {
    currentProduct: Product;
}

export default function RelatedProducts({ currentProduct }: RelatedProductsProps) {
    // Filter products: Same category, not the same ID. Take up to 4.
    const related = products
        .filter((p) => p.category === currentProduct.category && p.id !== currentProduct.id)
        .slice(0, 4);

    if (related.length === 0) return null;

    return (
        <section className="bg-black py-24 border-t border-white/10">
            <div className="container mx-auto px-6">
                <div className="mb-12">
                    <h2 className="text-3xl font-playfair font-medium text-white mb-2">You May Also Like</h2>
                    <p className="text-neutral-500 font-light">Curated suggestions based on your selection.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {related.map((product, i) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
