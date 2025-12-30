"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function ThemeMagneticCursor() {
    const [isHovered, setIsHovered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [magneticPos, setMagneticPos] = useState({ x: 0, y: 0 });
    const [isMagnetic, setIsMagnetic] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring configuration
    // Damping: Strength of opposing force (higher = less oscillation)
    // Stiffness: Strength of the spring (higher = faster snap)
    const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const moveMouse = (e: MouseEvent) => {
            if (!isVisible) setIsVisible(true);

            const target = e.target as HTMLElement;
            const magneticTarget = target.closest("button, a, [data-magnetic='true']");

            if (magneticTarget) {
                const rect = magneticTarget.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;

                // Distance check - only magnetize if close to center/within bounds
                // For simplicity, we just snap if hovering the element
                setMagneticPos({ x: centerX, y: centerY });
                setIsMagnetic(true);
                setIsHovered(true);

                // When magnetic, we drive motion with the element center
                mouseX.set(centerX);
                mouseY.set(centerY);
            } else {
                setIsMagnetic(false);
                mouseX.set(e.clientX);
                mouseY.set(e.clientY);

                // Check if hovering ANY switchable element
                const isClickable = target.closest("a, button, input, textarea, select, [role='button']");
                setIsHovered(!!isClickable);
            }
        };

        window.addEventListener("mousemove", moveMouse);
        document.documentElement.style.cursor = 'none';

        return () => {
            window.removeEventListener("mousemove", moveMouse);
            document.documentElement.style.cursor = '';
        };
    }, [isVisible, mouseX, mouseY]);

    // Cleanup for touch devices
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

            {/* Main Cursor Ring */}
            <motion.div
                className="absolute top-0 left-0 border border-primary/50 rounded-full"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: "-50%",
                    translateY: "-50%",
                    opacity: isVisible ? 1 : 0
                }}
                animate={{
                    width: isMagnetic ? 60 : (isHovered ? 40 : 20),
                    height: isMagnetic ? 60 : (isHovered ? 40 : 20),
                    borderColor: isMagnetic ? "var(--primary)" : (isHovered ? "var(--primary)" : "var(--primary-dark)"),
                    backgroundColor: isMagnetic ? "var(--primary-light)" : "transparent",
                    mixBlendMode: isMagnetic ? "difference" : "normal",
                    opacity: isMagnetic ? 0.8 : (isVisible ? 1 : 0)
                }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
            />

            {/* Central Dot - Hides when magnetic to let the ring take over */}
            <motion.div
                className="absolute top-0 left-0 bg-primary rounded-full transition-opacity duration-200"
                style={{
                    x: mouseX, // Raw mouse X for instant responsiveness on dot
                    y: mouseY, // Raw mouse Y
                    translateX: "-50%",
                    translateY: "-50%",
                    opacity: isVisible && !isMagnetic ? 1 : 0
                }}
                animate={{
                    width: 6,
                    height: 6
                }}
            />
        </div>
    );
}
