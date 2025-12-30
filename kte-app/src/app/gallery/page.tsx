"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GalleryReel } from "@/components/gallery/GalleryReel";

const galleryItems = [
    {
        src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop",
        category: "Editorial",
        title: "The Vision",
        size: "wide",
        type: "image"
    },
    {
        src: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop",
        category: "Campaign",
        title: "The Midnight Walk",
        size: "large",
        type: "image"
    },
    {
        src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
        category: "Lifestyle",
        title: "The Perfect Fit",
        size: "small",
        type: "image"
    },
    {
        src: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800",
        category: "Backstage",
        title: "Gold Accents",
        size: "small",
        type: "image"
    },
    {
        src: "/images/arnvlux_gallery_fabric.png",
        category: "Detail",
        title: "Fabric Motion",
        size: "wide",
        type: "image"
    },
    {
        src: "https://images.unsplash.com/photo-1559551409-dadc959f76b8?q=80&w=800",
        category: "Runway",
        title: "Summer Linen",
        size: "large",
        type: "image"
    },
    {
        src: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800",
        category: "Detail",
        title: "Executive",
        size: "small",
        type: "image"
    },
];

export default function GalleryPage() {
    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-cyan-400 selection:text-black">
            <Header />
            <main>
                {/* Hero */}
                <section className="pt-32 pb-10 px-6 text-center z-10 relative">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-9xl font-playfair font-medium mb-6 tracking-tighter"
                    >
                        THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">VAULT</span>
                    </motion.h1>
                    <p className="text-neutral-500 font-mono text-xs max-w-lg mx-auto tracking-[0.2em] uppercase">
                        Restricted Access // Level 9 Clearance
                    </p>
                </section>

                {/* The Vault Reel */}
                <GalleryReel items={galleryItems} />

                {/* Footer needs to be below the massive scroll container */}
                <div className="relative z-10 bg-black">
                    <Footer />
                </div>
            </main>
        </div>
    );
}
