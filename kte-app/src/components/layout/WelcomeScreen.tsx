"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function WelcomeScreen() {
    const [show, setShow] = useState(true);
    const [canEnter, setCanEnter] = useState(false);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Enter") {
                setShow(false);
                sessionStorage.setItem("arnvlux-visited", "true");
            }
        };

        const handleReplay = () => {
            setShow(true);
            sessionStorage.removeItem("arnvlux-visited");
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("replay-intro", handleReplay);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("replay-intro", handleReplay);
        };
    }, []);

    const handleEnter = () => {
        // Removed canEnter check to ensure responsiveness
        setShow(false);
        sessionStorage.setItem("arnvlux-visited", "true");
    };

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const } }}
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030303] cursor-default"
                >
                    {/* Background Texture */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(circle_at_center,black_40%,transparent_100%)] opacity-20" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_50%)]" />

                    {/* Main Content Container */}
                    <div className="relative z-10 flex flex-col items-center justify-center h-full gap-12">

                        {/* Title Section */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 1.2, ease: "easeOut" as const }}
                            className="relative text-center flex flex-col items-center"
                        >
                            <div className="overflow-hidden mb-2">
                                <motion.span
                                    initial={{ y: "100%" }}
                                    animate={{ y: 0 }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                    className="block text-xs md:text-sm font-mono text-primary/80 uppercase tracking-[0.5em]"
                                >
                                    Est. 2025 • Future Luxury
                                </motion.span>
                            </div>

                            <h1 className="text-7xl md:text-9xl font-bold font-playfair tracking-widest text-white mix-blend-difference uppercase leading-none">
                                Welcome
                            </h1>

                            {/* Subtitle / Brand */}
                            <motion.div
                                initial={{ opacity: 0, width: 0 }}
                                animate={{ opacity: 1, width: "100%" }}
                                transition={{ delay: 0.8, duration: 1 }}
                                className="h-px bg-white/20 mt-6 mb-6"
                            />

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1 }}
                                className="text-lg md:text-2xl font-light tracking-[0.3em] text-white/80 uppercase font-rajdhani"
                            >
                                ARNVLUX
                            </motion.p>
                        </motion.div>

                        {/* Centered Entry Button */}
                        <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.5, duration: 0.8 }}
                            onClick={(e) => {
                                e.stopPropagation();
                                handleEnter();
                            }}
                            className="group relative px-12 py-5 bg-transparent overflow-hidden"
                        >
                            {/* Button Borders/Background */}
                            <div className="absolute inset-0 border border-white/20 transition-all duration-500 group-hover:border-primary/50 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Animated Corners */}
                            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-white transition-all duration-300 group-hover:w-full group-hover:h-full group-hover:border-primary" />
                            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-white transition-all duration-300 group-hover:w-full group-hover:h-full group-hover:border-primary" />

                            <div className="relative flex items-center gap-3">
                                <span className="text-sm font-bold font-mono uppercase tracking-[0.3em] text-white group-hover:text-primary transition-colors">
                                    Initialize Experience
                                </span>
                            </div>
                        </motion.button>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 2, duration: 1 }}
                            className="absolute bottom-12 text-[10px] text-neutral-600 font-mono tracking-widest uppercase"
                        >
                            Press Enter or Click to Begin
                        </motion.p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
