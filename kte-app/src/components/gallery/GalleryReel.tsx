"use client";

import { motion, useScroll, useTransform, useSpring, useVelocity, useMotionValue } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";

interface GalleryItem {
    src: string;
    category: string;
    title: string;
    size: string;
    type: string;
}

interface GalleryReelProps {
    items: GalleryItem[];
}

export const GalleryReel = ({ items }: GalleryReelProps) => {
    const targetRef = useRef<HTMLDivElement>(null);
    const [selectedId, setSelectedId] = useState<number | null>(null);

    // Horizontal Scroll Logic
    // We cheat horizontal scroll by sticking the container and animating x based on vertical scroll
    // effectively turning vertical scroll into horizontal movement
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

    // Physics / Skew
    const scrollVelocity = useVelocity(scrollYProgress);
    const skewVelocity = useSpring(scrollVelocity, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // Map velocity to skew degrees
    const skewX = useTransform(skewVelocity, [-0.5, 0.5], ["-5deg", "5deg"]);

    // Disable body scroll when item is selected
    useEffect(() => {
        if (selectedId !== null) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    }, [selectedId]);

    const activeItem = selectedId !== null ? items[selectedId] : null;

    return (
        <section ref={targetRef} className="relative min-h-screen md:h-[400vh] bg-neutral-950">
            {/* Desktop: Sticky Horizontal Scroll */}
            <div className="hidden md:flex sticky top-0 h-screen items-center overflow-hidden">
                <motion.div
                    style={{ x, skewX }}
                    className="flex gap-10 pl-[10vw]"
                >
                    {items.map((item, index) => (
                        <motion.div
                            key={index}
                            layoutId={`card-${index}`}
                            onClick={() => setSelectedId(index)}
                            className={`relative flex-shrink-0 cursor-pointer group bg-neutral-900 overflow-hidden ${item.size === 'wide' ? 'w-[600px] aspect-video' :
                                item.size === 'large' ? 'w-[500px] aspect-[3/4]' :
                                    'w-[350px] aspect-[3/4]'
                                }`}
                            whileHover={{ scale: 0.98, opacity: 0.8 }}
                            transition={{ duration: 0.4 }}
                        >
                            <Image
                                src={item.src}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                                <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase mb-2">{item.category}</span>
                                <h3 className="text-3xl font-playfair text-white">{item.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Background Particles/Atmosphere */}
                <div className="absolute inset-0 pointer-events-none z-0 mix-blend-screen bg-[url('/noise.png')] opacity-5"></div>
            </div>

            {/* Mobile: Vertical Scroll */}
            <div className="md:hidden flex flex-col gap-6 p-6 pb-24">
                {items.map((item, index) => (
                    <motion.div
                        key={`mobile-${index}`}
                        onClick={() => setSelectedId(index)}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="relative w-full aspect-[3/4] bg-neutral-900 overflow-hidden cursor-pointer group"
                    >
                        <Image
                            src={item.src}
                            alt={item.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end">
                            <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase mb-2">{item.category}</span>
                            <h3 className="text-2xl font-playfair text-white">{item.title}</h3>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Expanded View */}
            {selectedId !== null && activeItem && (
                <div className="fixed inset-0 z-[100] grid place-items-center">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedId(null)}
                        className="absolute inset-0 bg-black/90 backdrop-blur-md"
                    />

                    <motion.div
                        layoutId={`card-${selectedId}`}
                        className="relative w-[90vw] h-[80vh] bg-neutral-900 overflow-hidden shadow-2xl z-10"
                    >
                        <button
                            onClick={(e) => { e.stopPropagation(); setSelectedId(null); }}
                            className="absolute top-4 right-4 z-50 p-2 bg-black/50 text-white rounded-full hover:bg-white hover:text-black transition-colors"
                        >
                            <X size={24} />
                        </button>

                        <Image
                            src={activeItem.src}
                            alt={activeItem.title}
                            fill
                            className="object-cover"
                            priority
                        />

                        <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-black via-black/80 to-transparent">
                            <div className="flex items-end justify-between max-w-7xl mx-auto">
                                <div>
                                    <span className="text-sm font-mono text-cyan-400 tracking-[0.2em] uppercase mb-4 block border-l-2 border-cyan-400 pl-4">{activeItem.category} // ARCHIVED</span>
                                    <h2 className="text-6xl md:text-8xl font-playfair text-white">{activeItem.title}</h2>
                                </div>
                                <div className="hidden md:block text-right">
                                    <p className="text-neutral-400 font-mono text-xs max-w-xs">
                                        SECURE ASSET ID: {selectedId}
                                        <br />
                                        RESOLUTION: 8K
                                        <br />
                                        STATUS: UNLOCKED
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </section>
    );
}

