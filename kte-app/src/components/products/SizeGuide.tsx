"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Ruler } from "lucide-react";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Category } from "@/types/product";

interface SizeGuideProps {
    category: Category;
}

export function SizeGuide({ category }: SizeGuideProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<"chart" | "smart">("chart");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Smart Fit State
    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [recommendation, setRecommendation] = useState<string | null>(null);

    const calculateFit = () => {
        const h = parseInt(height);
        const w = parseInt(weight);
        if (!h || !w) return;

        let size = "M";
        if (w < 60) size = "S";
        if (w >= 60 && w < 75) size = "M";
        if (w >= 75 && w < 85) size = "L";
        if (w >= 85 && w < 95) size = "XL";
        if (w >= 95) size = "XXL";

        // Height Adjustment
        if (h > 190 && (size === "S" || size === "M")) size = "L";

        setRecommendation(size);
    };

    // Default to suits if category isn't specifically mapped, or map broadly
    const getTableData = () => {
        switch (category) {
            case "Suits":
            case "Outerwear":
            case "Shirts":
            case "T-Shirts":
                return {
                    headers: ["Size", "Chest (in)", "Waist (in)", "Sleeve (in)"],
                    rows: [
                        ["S", "36-38", "30-32", "32.5"],
                        ["M", "38-40", "32-34", "33.5"],
                        ["L", "40-42", "34-36", "34.5"],
                        ["XL", "42-44", "36-38", "35.5"],
                        ["XXL", "44-46", "38-40", "36.5"],
                    ]
                };
            case "Pants":
                return {
                    headers: ["Size", "Waist (in)", "Hip (in)", "Inseam (in)"],
                    rows: [
                        ["30", "30", "37", "32"],
                        ["32", "32", "39", "32"],
                        ["34", "34", "41", "32.5"],
                        ["36", "36", "43", "32.5"],
                        ["38", "38", "45", "33"],
                    ]
                };
            case "Footwear":
                return {
                    headers: ["US Size", "UK Size", "EU Size", "CM"],
                    rows: [
                        ["7", "6", "40", "25"],
                        ["8", "7", "41", "26"],
                        ["9", "8", "42", "27"],
                        ["10", "9", "43", "28"],
                        ["11", "10", "44", "29"],
                    ]
                };
            default:
                return null;
        }
    };

    const data = getTableData();

    if (!data) return null;

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition-colors border-b border-transparent hover:border-white pb-1"
            >
                <Ruler className="w-4 h-4" />
                <span>Size Guide</span>
            </button>

            {mounted && createPortal(
                <AnimatePresence>
                    {isOpen && (
                        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setIsOpen(false)}
                                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                            />
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                className="relative bg-neutral-900 border border-white/10 p-8 md:p-12 max-w-2xl w-full shadow-2xl overflow-hidden"
                            >
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors"
                                >
                                    <X className="w-6 h-6" />
                                </button>

                                <h2 className="text-2xl font-playfair font-medium mb-2 text-white">Size Guide</h2>
                                <p className="text-neutral-400 text-sm mb-8 uppercase tracking-widest">{category}</p>

                                <div className="flex gap-4 mb-8 border-b border-white/10">
                                    <button
                                        onClick={() => setActiveTab("chart")}
                                        className={`pb-2 text-sm uppercase tracking-widest transition-colors ${activeTab === "chart" ? "text-primary border-b border-primary" : "text-neutral-500 hover:text-white"}`}
                                    >
                                        Size Chart
                                    </button>
                                    <button
                                        onClick={() => setActiveTab("smart")}
                                        className={`pb-2 text-sm uppercase tracking-widest transition-colors ${activeTab === "smart" ? "text-primary border-b border-primary" : "text-neutral-500 hover:text-white"}`}
                                    >
                                        Smart Fit AI
                                    </button>
                                </div>

                                {activeTab === "chart" ? (
                                    <>
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-sm text-left">
                                                <thead>
                                                    <tr className="border-b border-white/10">
                                                        {data.headers.map((h, i) => (
                                                            <th key={i} className="py-4 px-4 font-bold uppercase tracking-wider text-neutral-300">
                                                                {h}
                                                            </th>
                                                        ))}
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {data.rows.map((row, i) => (
                                                        <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                                            {row.map((cell, j) => (
                                                                <td key={j} className="py-4 px-4 text-neutral-400 font-mono">
                                                                    {cell}
                                                                </td>
                                                            ))}
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                        <p className="mt-8 text-xs text-neutral-500 text-center">
                                            Measurements are in inches. Standard Algorithm v2.1.
                                        </p>
                                    </>
                                ) : (
                                    <div className="space-y-6">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-xs uppercase tracking-widest text-neutral-500">Height (cm)</label>
                                                <input
                                                    type="number"
                                                    value={height}
                                                    onChange={(e) => setHeight(e.target.value)}
                                                    className="w-full bg-white/5 border border-white/10 p-3 text-white focus:border-primary outline-none text-sm"
                                                    placeholder="e.g. 180"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs uppercase tracking-widest text-neutral-500">Weight (kg)</label>
                                                <input
                                                    type="number"
                                                    value={weight}
                                                    onChange={(e) => setWeight(e.target.value)}
                                                    className="w-full bg-white/5 border border-white/10 p-3 text-white focus:border-primary outline-none text-sm"
                                                    placeholder="e.g. 75"
                                                />
                                            </div>
                                        </div>

                                        <button
                                            onClick={calculateFit}
                                            className="w-full py-3 bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-primary hover:text-white transition-colors"
                                        >
                                            Analyze Biometrics
                                        </button>

                                        {recommendation && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="bg-primary/10 border border-primary/30 p-4 text-center"
                                            >
                                                <p className="text-xs text-primary uppercase tracking-widest mb-1">Recommended Size</p>
                                                <p className="text-3xl font-playfair font-bold text-white">{recommendation}</p>
                                            </motion.div>
                                        )}
                                    </div>
                                )}
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </>
    );
}
