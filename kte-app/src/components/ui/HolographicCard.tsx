"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";

interface HolographicCardProps {
    id: string | number;
    name: string;
    category: string;
    image: string;
    description: string;
    index: number;
}

export const HolographicCard = ({ id, name, category, image, description, index }: HolographicCardProps) => {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateY,
                rotateX,
                transformStyle: "preserve-3d",
            }}
            className={`relative group h-[500px] w-full bg-neutral-900 rounded-xl overflow-hidden border border-white/5 hover:border-white/20 transition-colors duration-500 ${index === 1 ? 'md:-mt-12' : ''}`}
        >
            <Link href={`/products/${id}`} className="block h-full w-full relative transform-style-3d">
                {/* Main Content Layer - Pushed back slightly */}
                <div
                    style={{
                        transform: "translateZ(50px)",
                        transformStyle: "preserve-3d",
                    }}
                    className="absolute inset-0 z-10"
                >
                    <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                </div>

                {/* Holographic Overlay Layer (The "Ghost") */}
                <div
                    style={{
                        transform: "translateZ(80px) translateX(10px)",
                    }}
                    className="absolute inset-0 z-20 opacity-0 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none mix-blend-color-dodge"
                >
                    <Image
                        src={image}
                        alt="hologram"
                        fill
                        className="object-cover filter contrast-150 brightness-125 saturate-0"
                    />
                </div>

                {/* Data Deco Layer */}
                <div
                    style={{ transform: "translateZ(100px)" }}
                    className="absolute inset-x-0 bottom-0 p-8 z-30"
                >
                    <div className="flex justify-between items-end mb-4 border-b border-white/10 pb-4">
                        <div>
                            <span className="text-xs font-mono text-primary/80 mb-2 block tracking-widest">
                                CASE: {category.toUpperCase()}
                            </span>
                            <h3 className="text-3xl font-playfair text-white">{name}</h3>
                        </div>
                        <div className="text-right">
                            <span className="text-[10px] text-white/40 block font-mono">ID: {id.toString().padStart(4, '0')}</span>
                            <span className="text-[10px] text-white/40 block font-mono">SYS.V9</span>
                        </div>
                    </div>

                    <p className="text-sm text-neutral-400 font-light line-clamp-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        {description}
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-xs text-primary font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                        <span>ACCESSING SECURE DATA...</span>
                    </div>
                </div>

                {/* Tech Lines / Grid Overlay */}
                <div className="absolute inset-0 z-40 pointer-events-none border border-white/5 rounded-xl">
                    <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-white/30" />
                    <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-white/30" />
                </div>
            </Link>
        </motion.div>
    );
};
