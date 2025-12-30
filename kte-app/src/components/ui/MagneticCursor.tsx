"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function MagneticCursor() {
    const [isHovered, setIsHovered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring animation for the cursor
    const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const moveMouse = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
            if (!isVisible) setIsVisible(true);

            // Event Delegation: Check if target is clickable
            const target = e.target as HTMLElement;
            const isClickable = target.closest("a, button, input, textarea, select, [role='button'], .hover-target, h1, h2");
            setIsHovered(!!isClickable);
        };

        window.addEventListener("mousemove", moveMouse);

        // Hide default cursor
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
        <>
            <style jsx global>{`
                @media (pointer: fine) {
                    * { cursor: none !important; }
                }
            `}</style>

            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9999]"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: "-50%",
                    translateY: "-50%",
                    opacity: isVisible ? 1 : 0,
                }}
            >
                {/* Main Dot - Always snappy (using raw mouse coordinates for immediate feedback) 
                    We render this independently or use a very stiff spring. 
                    Actually, let's keep it attached to the springy parent for cohesion, 
                    but maybe we want the dot to be "instant".
                    For better feel, let's decouple:
                */}
            </motion.div>

            {/* Decoupled Dot for instant response */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9999]"
                style={{
                    x: mouseX,
                    y: mouseY,
                    translateX: "-50%",
                    translateY: "-50%",
                    opacity: isVisible ? 1 : 0
                }}
            >
                <div className={`w-1.5 h-1.5 bg-white rounded-full transition-all duration-300 ${isHovered ? 'scale-0' : 'scale-100'}`} />
            </motion.div>

            {/* Trailing Ring */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9999]"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: "-50%",
                    translateY: "-50%",
                    opacity: isVisible ? 1 : 0,
                }}
            >
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80 transition-all duration-300"
                    animate={{
                        width: isHovered ? 60 : 30,
                        height: isHovered ? 60 : 30,
                        backgroundColor: isHovered ? "rgba(255, 255, 255, 0.05)" : "transparent",
                        borderWidth: isHovered ? "1px" : "1px",
                        borderColor: isHovered ? "rgba(255, 255, 255, 0.4)" : "rgba(255, 255, 255, 0.3)",
                        backdropFilter: isHovered ? "blur(1px)" : "none",
                    }}
                />
            </motion.div>
        </>
    );
}
