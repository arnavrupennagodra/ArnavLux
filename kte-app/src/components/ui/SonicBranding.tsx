"use client";

import { useEffect } from "react";
import { useSound } from "@/context/SoundContext";

export function SonicBranding() {
    const { playSound } = useSound();

    useEffect(() => {
        // Attach listeners to all interactive elements
        const handleMouseEnter = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            // Check if target is interactive
            if (target.closest("a, button, [role='button']")) {
                playSound("hover");
            }
        };

        const handleClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.closest("a, button, [role='button']")) {
                // Optional: Distinct click sound
                // playSound("click"); 
                // For now, let's keep it simple or use the same sound differently
            }
        };

        window.addEventListener("mouseenter", handleMouseEnter, true); // Capture phase to catch deep elements
        // window.addEventListener("click", handleClick, true);

        return () => {
            window.removeEventListener("mouseenter", handleMouseEnter, true);
            // window.removeEventListener("click", handleClick, true);
        };
    }, [playSound]);

    return null; // Headless component
}
