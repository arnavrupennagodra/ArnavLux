"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { products } from "@/data/products";
import { HolographicCard } from "@/components/ui/HolographicCard"; // Import the new component
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProductShowcase() {
    // Get latest products (e.g., items 4-7)
    const showcaseProducts = products.slice(4, 7);

    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    // Background parallax
    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

    return (
        <section
            className="py-32 bg-neutral-900 relative overflow-hidden"
            ref={containerRef}
            style={{ perspective: "1000px" }} // Essential for 3D context
        >
            <div className="container mx-auto px-4 mb-20 relative z-10">
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <span className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400 mb-4 block animate-pulse">
                        System.V9 // Archives
                    </span>
                    <h2 className="text-5xl md:text-7xl font-playfair font-medium text-white mb-6 tracking-tighter">
                        Holographic <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">Atelier</span>
                    </h2>
                    <p className="text-neutral-400 font-light max-w-xl mx-auto font-mono text-sm mb-8">
                        [SECURE CONNECTION ESTABLISHED] <br />
                        Analyzing premium assets from the private vault.
                    </p>

                    <Link href="/vault" className="inline-flex items-center gap-3 px-8 py-3 bg-white/5 border border-white/20 hover:bg-white/10 hover:border-cyan-400 text-white font-mono text-xs tracking-[0.2em] transition-all group">
                        <span className="group-hover:text-cyan-400 transition-colors">ENTER THE VAULT</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform group-hover:text-cyan-400" />
                    </Link>
                </motion.div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {showcaseProducts.map((product, i) => (
                        <motion.div
                            key={product.id}
                            variants={fadeUp}
                            className="relative"
                        >
                            <HolographicCard
                                id={product.id}
                                name={product.name}
                                category={product.category}
                                image={product.image}
                                description={product.description}
                                index={i}
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Futuristic Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                {/* Cyber Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />

                {/* Glow Orbs */}
                <motion.div style={{ y }} className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] mix-blend-screen" />
                <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], [-100, 100]) }} className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] mix-blend-screen" />
            </div>
        </section>
    );
}
