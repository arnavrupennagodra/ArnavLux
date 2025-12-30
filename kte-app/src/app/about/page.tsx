"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-primary selection:text-black">
            <Header />
            <main>
                {/* Hero Section */}
                <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-neutral-900">
                    <div className="absolute inset-0">
                        {/* CSS Cyber Grid - Holographic Field */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(226,232,240,0.1)_0%,transparent_50%)] animate-pulse" />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative z-10 text-center max-w-4xl px-4"
                    >
                        <span className="block text-xs font-bold uppercase tracking-[0.3em] text-primary mb-6 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">The Lab</span>
                        <h1 className="text-5xl md:text-7xl font-playfair font-bold leading-tight mb-8">
                            Engineering <br /><span className="italic text-white/50">The Future</span>
                        </h1>
                        <p className="text-xl text-neutral-400 font-light leading-relaxed max-w-2xl mx-auto">
                            ARNVLUX is not merely a label; it is a design system.
                            Born from a desire to merge algorithmic precision with human creativity.
                        </p>
                    </motion.div>
                </section>

                {/* Philosophy Grid */}
                <section className="py-32 container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
                        {[
                            { title: "Legacy Code", desc: "Honoring the fundamental algorithms of traditional tailoring." },
                            { title: "R&D", desc: "Pushing boundaries with experimental textiles and modular silhouettes." },
                            { title: "Limited Access", desc: "Encrypted collections available only to verified clientele." }
                        ].map((item, i) => (
                            <div key={i} className="group text-center md:text-left">
                                <span className="block text-4xl font-playfair text-white/10 group-hover:text-primary/50 transition-colors duration-500 mb-6 font-mono">0{i + 1}</span>
                                <h3 className="text-2xl font-playfair text-white mb-4">{item.title}</h3>
                                <p className="text-neutral-500 font-light leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Atelier/Stats */}
                <section className="py-32 border-t border-white/10 relative overflow-hidden">
                    {/* Background Grid for continuity */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

                    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-20 relative z-10">
                        <div className="flex-1 space-y-8">
                            <h2 className="text-4xl md:text-5xl font-playfair">Global Network</h2>
                            <p className="text-neutral-400 font-light text-lg leading-relaxed">
                                From our main laboratory in Sudan to nodes across the globe, ARNVLUX delivers
                                precision-engineered garments to a clientele that demands optimization.
                            </p>
                            <div className="grid grid-cols-2 gap-8 pt-8">
                                <div>
                                    <span className="block text-4xl font-playfair text-white">25+</span>
                                    <span className="text-xs uppercase tracking-widest text-neutral-600">Countries Served</span>
                                </div>
                                <div>
                                    <span className="block text-4xl font-playfair text-white">Unique</span>
                                    <span className="text-xs uppercase tracking-widest text-neutral-600">Design Philosophy</span>
                                </div>
                            </div>
                        </div>

                        {/* Holographic Signal Visual */}
                        <div className="flex-1 w-full h-[500px] relative flex items-center justify-center p-12 overflow-hidden border border-white/10 bg-black/50 backdrop-blur-sm">
                            <div className="absolute inset-0 md:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_70%)]" />
                            {/* Animated Rings */}
                            <div className="absolute w-[400px] h-[400px] border border-primary/20 rounded-full animate-[spin_10s_linear_infinite]" />
                            <div className="absolute w-[300px] h-[300px] border border-primary/30 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                            <div className="absolute w-[200px] h-[200px] border border-white/10 rounded-full animate-pulse" />

                            {/* Central Node */}
                            <img
                                src="/globe.svg"
                                alt="Global Network"
                                className="w-32 h-32 opacity-80 drop-shadow-[0_0_15px_rgba(226,232,240,0.5)] invert relative z-10"
                            />

                            {/* Data points */}
                            <div className="absolute inset-0">
                                <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-ping" />
                                <div className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 bg-white rounded-full animate-ping delay-700" />
                                <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-primary rounded-full animate-ping delay-300" />
                            </div>

                            <div className="absolute bottom-4 left-4 font-mono text-[10px] text-primary/50">
                                SIGNAL: ACTIVE <br />
                                LATENCY: 0.12ms
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

