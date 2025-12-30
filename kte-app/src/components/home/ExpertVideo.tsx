"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { Play } from "lucide-react";

export function ExpertVideo() {
    return (
        <section className="py-24 bg-black relative overflow-hidden">
            {/* Abstract Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-20" />

            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
                <div className="flex-1 space-y-6">
                    <motion.span
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        className="text-primary font-rajdhani uppercase tracking-widest font-bold"
                    >
                        Expert Analysis
                    </motion.span>
                    <motion.h2
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        className="text-4xl md:text-5xl font-oswald font-bold text-white uppercase"
                    >
                        Understanding <span className="text-white text-stroke">Titanium</span> Durability
                    </motion.h2>
                    <motion.p
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        className="text-muted-foreground text-lg"
                    >
                        Join our Chief Technical Officer as he breaks down the stress-test results of our new Titanium Harvester Blades.
                        Built to withstand 50,000 hours of rigorous field operation.
                    </motion.p>
                    <motion.button
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        className="flex items-center gap-3 text-white font-oswald uppercase tracking-wide group"
                    >
                        <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-colors">
                            <Play className="w-4 h-4 fill-current ml-1" />
                        </div>
                        <span>Watch Breakdown</span>
                    </motion.button>
                </div>

                {/* Video Container (Placeholder for now, designed to look like a high-end player) */}
                <div className="flex-1 w-full max-w-2xl">
                    <div className="relative aspect-video bg-zinc-900 rounded-xl overflow-hidden border border-white/10 shadow-2xl group cursor-pointer">
                        <video
                            src="/Video/I_want_you_202512251920_zr9l2.mp4"
                            className="w-full h-full object-cover"
                            controls
                            poster="/placeholder-video-thumb.jpg"
                        />

                        {/* Overlay only when paused or initial (logic handled by browser controls for now for simplicity, 
                            or we can implement custom controls if user wants, but browser native is safest for this file type) 
                        */}
                    </div>
                </div>
            </div>
        </section>
    );
}
