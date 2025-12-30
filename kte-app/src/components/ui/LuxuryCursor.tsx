"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function LuxuryCursor() {
    const [isHovered, setIsHovered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring for the trailing diamond
    const springConfig = { damping: 20, stiffness: 250, mass: 0.5 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const moveMouse = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
            if (!isVisible) setIsVisible(true);

            // Check for clickable elements
            const target = e.target as HTMLElement;
            const isClickable = target.closest("a, button, input, textarea, select, [role='button'], .hover-target");
            setIsHovered(!!isClickable);
        };

        window.addEventListener("mousemove", moveMouse);
        document.documentElement.style.cursor = 'none';

        return () => {
            window.removeEventListener("mousemove", moveMouse);
            document.documentElement.style.cursor = '';
        };
    }, [mouseX, mouseY, isVisible]);

    // Don't render on touch devices
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
        return null;
    }

    return (
        <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
            {/* Global Cursor Hide */}
            <style jsx global>{`
                @media (pointer: fine) {
                    * { cursor: none !important; }
                }
            `}</style>

            {/* The "Trailer" - Diamond Shape */}
            <motion.div
                className="absolute top-0 left-0"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: "-50%",
                    translateY: "-50%",
                    opacity: isVisible ? 1 : 0,
                }}
            >
                <motion.div
                    className="border border-yellow-500/50 bg-yellow-500/5 backdrop-blur-[1px]"
                    animate={{
                        width: isHovered ? 40 : 24,
                        height: isHovered ? 40 : 24,
                        rotate: isHovered ? 45 : 45, // Always diamond
                        scale: isHovered ? 1.2 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
            </motion.div>

            {/* The "Pointer" - Sharp Center Dot */}
            <motion.div
                className="absolute top-0 left-0"
                style={{
                    x: mouseX,
                    y: mouseY,
                    translateX: "-50%",
                    translateY: "-50%",
                    opacity: isVisible ? 1 : 0
                }}
            >
                <motion.div
                    className="w-1 h-1 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                    animate={{
                        rotate: 45, // Diamond dot
                        scale: isHovered ? 0.5 : 1,
                    }}
                />
            </motion.div>
        </div>
    );
}
