"use client";

import { Product } from "@/types/product";
import { ShoppingBag, Eye } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { useSound } from "@/context/SoundContext";
import { useRef } from "react";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart();
    const { showToast } = useToast();
    const { playSound } = useSound();

    // 3D Tilt Logic
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7.5deg", "-7.5deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7.5deg", "7.5deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXVal = e.clientX - rect.left;
        const mouseYVal = e.clientY - rect.top;
        const xPct = mouseXVal / width - 0.5;
        const yPct = mouseYVal / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const handleAddToCart = () => {
        addToCart(product);
        playSound("success");
        showToast(`${product.name} added to cart`, "success");
    };

    const variants = {
        hidden: { opacity: 0, y: 30, scale: 0.95 },
        show: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.5, ease: "easeInOut" as const }
        },
        exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }
    };

    return (
        <motion.div
            ref={ref}
            className="group relative block perspective-1000"
            variants={variants}
            onMouseEnter={() => playSound("hover")}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
        >
            {/* Glass Container */}
            <div className="relative p-2 bg-white/5 border border-white/5 ring-1 ring-white/10 rounded-lg backdrop-blur-sm transition-all duration-300 group-hover:border-accent/40 group-hover:ring-accent/40 group-hover:shadow-[0_0_20px_-5px_rgba(6,182,212,0.3)]">

                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md bg-black mb-4 transform-style-3d border border-white/5">
                    {/* Glitch Layers (Visible on Hover) */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-60 mix-blend-color-dodge transition-opacity duration-100 z-10 pointer-events-none">
                        <Image
                            src={product.image}
                            alt="glitch-r"
                            fill
                            className="object-cover translate-x-[3px] scale-105"
                            style={{ filter: "hue-rotate(90deg)" }}
                        />
                    </div>
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-60 mix-blend-color-dodge transition-opacity duration-100 z-10 pointer-events-none">
                        <Image
                            src={product.image}
                            alt="glitch-b"
                            fill
                            className="object-cover -translate-x-[3px] scale-105"
                            style={{ filter: "hue-rotate(-90deg)" }}
                        />
                    </div>

                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-700 ease-out sm:grayscale sm:group-hover:grayscale-0 group-hover:scale-110 opacity-80 group-hover:opacity-100 relative z-0"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    {/* Holographic Sheen overlay */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-30 bg-gradient-to-tr from-accent/0 via-accent/30 to-primary/0 z-20 transition-opacity duration-500 pointer-events-none transform translate-z-20" />

                    {/* Overlay / Actions */}
                    <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full transition-transform duration-300 group-hover:translate-y-0 flex gap-2 z-30 transform translate-z-30">
                        <button
                            onClick={handleAddToCart}
                            className="bg-white text-black py-2.5 px-4 text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-black transition-colors flex items-center justify-center gap-2 clip-path-slant flex-[2]"
                        >
                            <ShoppingBag className="w-3 h-3" />
                            Add to Cart
                        </button>
                        <Link
                            href={`/products/${product.id}`}
                            className="bg-white/10 text-white backdrop-blur-md border border-white/20 py-2.5 px-3 hover:bg-white hover:text-black transition-colors flex items-center justify-center clip-path-slant-reverse flex-1"
                            title="View Details"
                        >
                            <Eye className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                <div className="flex justify-between items-start px-1 pb-1 transform translate-z-10">
                    <div>
                        {/* Glitch Text Effect on Hover */}
                        <h3 className="text-lg font-playfair text-foreground font-medium mb-1 leading-tight group-hover:text-accent transition-colors relative">
                            <span className="relative z-10">{product.name}</span>
                        </h3>
                        <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-inter group-hover:text-neutral-400">
                            {product.category}
                        </p>
                    </div>
                    <span className="text-sm font-rajdhani font-semibold text-neutral-400 group-hover:text-accent transition-colors">
                        ${product.price.toLocaleString()}
                    </span>
                </div>
            </div>
        </motion.div>
    );
}
