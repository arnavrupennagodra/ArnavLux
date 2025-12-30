"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Box, Image as ImageIcon } from "lucide-react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";

// Dynamically import 3D viewer to avoid SSR issues with canvas
const ThreeDViewer = dynamic(() => import("./ThreeDViewer"), { ssr: false });

interface ProductVisualsProps {
    image: string;
    name: string;
}

export function ProductVisuals({ image, name }: ProductVisualsProps) {
    const [viewMode, setViewMode] = useState<'image' | '3d'>('image');

    return (
        <div className="relative h-[50vh] lg:h-screen lg:sticky lg:top-0 w-full overflow-hidden bg-neutral-900 group">
            <AnimatePresence mode="wait">
                {viewMode === 'image' ? (
                    <motion.div
                        key="image"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="relative w-full h-full"
                    >
                        <Image
                            src={image}
                            alt={name}
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 lg:opacity-40" />
                    </motion.div>
                ) : (
                    <motion.div
                        key="3d"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="relative w-full h-full bg-gradient-to-br from-neutral-800 to-neutral-900"
                    >
                        <ThreeDViewer />
                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs text-white/50 pointer-events-none uppercase tracking-widest font-inter">
                            Drag to Rotate
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>



            {/* View Mode Toggles */}
            <div className="absolute bottom-8 right-8 z-20 flex gap-2">
                <button
                    onClick={() => setViewMode('image')}
                    className={`p-3 rounded-full backdrop-blur-md transition-all duration-300 ${viewMode === 'image' ? 'bg-white text-black' : 'bg-black/30 text-white/70 hover:bg-black/50 hover:text-white'}`}
                    title="View Image"
                >
                    <ImageIcon size={20} />
                </button>
                <button
                    onClick={() => setViewMode('3d')}
                    className={`p-3 rounded-full backdrop-blur-md transition-all duration-300 ${viewMode === '3d' ? 'bg-white text-black' : 'bg-black/30 text-white/70 hover:bg-black/50 hover:text-white'}`}
                    title="View 3D Model"
                >
                    <Box size={20} />
                </button>
            </div>
        </div>
    );
}
