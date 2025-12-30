"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function SimpleMagneticCursor() {
    const [isHovered, setIsHovered] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [isCanvas, setIsCanvas] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Spring for smooth movement
    const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const moveMouse = (e: MouseEvent) => {
            if (!isVisible) setIsVisible(true);

            const target = e.target as HTMLElement;

            // Check if hovering a 3D Canvas
            const onCanvas = target.tagName.toLowerCase() === 'canvas';
            setIsCanvas(onCanvas);

            // Update mouse position (Always raw, no magnetic snapping)
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);

            // Interaction state
            const isClickable = target.closest("a, button, input");
            setIsHovered(!!isClickable && !onCanvas);
        };

        window.addEventListener("mousemove", moveMouse);

        return () => {
            window.removeEventListener("mousemove", moveMouse);
            // Ensure cursor is restored on unmount
            document.documentElement.style.cursor = '';
        };
    }, [isVisible, mouseX, mouseY]);

    // Handle global cursor style based on isCanvas state
    useEffect(() => {
        if (isCanvas) {
            document.documentElement.style.cursor = 'auto'; // Show default cursor on 3D
        } else {
            document.documentElement.style.cursor = 'none'; // Hide default cursor otherwise
        }
    }, [isCanvas]);

    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
        return null; // No cursor on touch
    }

    // If on canvas, don't render custom cursor
    if (isCanvas) return null;

    return (
        <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
            <style jsx global>{`
                @media (pointer: fine) {
                    /* Only hide cursor if NOT on canvas */
                    html:not(:has(canvas:hover)) * { cursor: none !important; }
                }
            `}</style>

            {/* Simple Circle Cursor */}
            <motion.div
                className="absolute top-0 left-0 rounded-full bg-white mix-blend-difference"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: "-50%",
                    translateY: "-50%",
                    opacity: isVisible ? 1 : 0
                }}
                animate={{
                    width: isHovered ? 20 : 10,
                    height: isHovered ? 20 : 10,
                    scale: 1, // No massive scaling
                }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
            />
        </div>
    );
}
