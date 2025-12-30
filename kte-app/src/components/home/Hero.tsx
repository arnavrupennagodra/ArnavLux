"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LiquidChrome } from "./LiquidChrome";
import { Magnetic } from "@/components/ui/Magnetic";
import { useEffect, useState } from "react";

// Text Scramble Component
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&";

function TextScramble({ text, className }: { text: string, className?: string }) {
    const [display, setDisplay] = useState(text);
    const [cycle, setCycle] = useState(0);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        let iteration = 0;

        const animate = () => {
            interval = setInterval(() => {
                setDisplay(
                    text
                        .split("")
                        .map((letter, index) => {
                            if (index < iteration) {
                                return text[index];
                            }
                            return letters[Math.floor(Math.random() * letters.length)];
                        })
                        .join("")
                );

                if (iteration >= text.length) {
                    clearInterval(interval);
                }

                iteration += 1 / 3;
            }, 30);
        };

        // Slight delay to start
        setTimeout(animate, 500);

        return () => clearInterval(interval);
    }, [text]);

    return <span className={className}>{display}</span>;
}

export default function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden bg-background flex items-center justify-center">
            {/* Dynamic Background */}
            {/* Dynamic Video Background */}
            {/* Dynamic Background: Liquid Chrome */}
            <LiquidChrome />

            {/* Subtle Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 z-[1]" />



            {/* Ambient Light/Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full opacity-50 animate-pulse-slow pointer-events-none" />

            <div className="container relative z-10 px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                >
                    <span className="inline-block py-1 px-3 border border-white/10 rounded-full bg-white/5 backdrop-blur-md text-xs font-inter uppercase tracking-[0.2em] text-gray-300 mb-8">
                        Est. 2025
                    </span>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                    className="relative"
                >
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-playfair font-bold text-white mb-8 leading-tight tracking-tight relative z-10 drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]">
                        <TextScramble text="FUTURE" /> <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-white animate-pulse-slow">
                            <TextScramble text="LUXE" />
                        </span>
                    </h1>

                    {/* Parallax Depth Layer - Subtle 3D Hint */}
                    <motion.div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] -z-10 opacity-30 pointer-events-none"
                        animate={{
                            rotate: [0, 5, -5, 0],
                            scale: [1, 1.05, 1]
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-primary)_0%,_transparent_70%)] blur-[100px]" />
                    </motion.div>
                </motion.div>

                <motion.p
                    className="max-w-xl mx-auto text-lg text-neutral-200 font-inter font-light leading-relaxed mb-12 relative z-10 drop-shadow-md"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
                >
                    Where garment construction meets aerospace precision.
                    Defining the next era of fashion.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
                    className="relative z-10"
                >
                    <Magnetic>
                        <Link
                            href="/products"
                            className="group relative inline-flex items-center gap-4 px-12 py-4 bg-white text-black rounded-full font-inter uppercase tracking-widest text-sm hover:bg-primary hover:text-white transition-all duration-500"
                        >
                            <span>Explore Collection</span>
                            <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
                        </Link>
                    </Magnetic>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
            >
                <span className="text-[10px] uppercase tracking-widest text-gray-500">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent" />
            </motion.div>
        </section>
    );
}
