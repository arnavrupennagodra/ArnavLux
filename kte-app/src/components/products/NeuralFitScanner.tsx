"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Scan, Activity, ArrowRight, ShieldCheck, Sliders } from "lucide-react";
import { useSound } from "@/context/SoundContext";

type Step = "idle" | "input" | "scanning" | "result";
type StylePref = "slim" | "regular" | "relaxed";

export function NeuralFitScanner({ onSizeRecommend }: { onSizeRecommend?: (size: string) => void }) {
    const [step, setStep] = useState<Step>("idle");
    const [height, setHeight] = useState("");
    const [weight, setWeight] = useState("");
    const [stylePref, setStylePref] = useState<StylePref>("regular");
    const [result, setResult] = useState<{ size: string; confidence: number } | null>(null);
    const { playSound } = useSound();

    const startScan = () => {
        playSound("click");
        setStep("input");
    };

    const processData = () => {
        if (!height || !weight) {
            playSound("error");
            return;
        }

        playSound("on");
        setStep("scanning");

        // Simulate processing
        setTimeout(() => {
            const h = parseInt(height);
            const w = parseInt(weight);
            let size = "M";
            let confidence = 89 + Math.floor(Math.random() * 10); // 89-99%

            // Logic including style preference
            // Base calculation
            let numericSize = 2; // S=1, M=2, L=3, XL=4...

            if (h < 170 && w < 65) numericSize = 1; // S
            else if (h >= 170 && h < 178 && w < 75) numericSize = 2; // M
            else if (h >= 178 && h < 185 && w < 85) numericSize = 3; // L
            else if (h >= 185 || w >= 85) numericSize = 4; // XL

            // Adjust for style
            if (stylePref === "slim") {
                // Keep strictly fitted, maybe confidence drops if body type is on edge
                confidence -= 2;
            } else if (stylePref === "relaxed") {
                // Upsize if bordering?
                // For simplicity, we'll just slightly boost confidence in a larger size
                // or keep same size but say 'Relaxed Fit'
                // Let's actually shift size if it's borderline, or just output standard size
                // but confidence reflects the 'match' to that style.
                // Actually, let's keep logic simple:
                if (w > 80 && numericSize === 3) numericSize = 4; // Push to XL for relaxed
            }

            const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
            size = sizes[numericSize];

            setResult({ size, confidence });
            setStep("result");
            playSound("success");
            if (onSizeRecommend) onSizeRecommend(size);
        }, 2500);
    };

    const reset = () => {
        playSound("click");
        setStep("idle");
        setHeight("");
        setWeight("");
        setResult(null);
    };

    return (
        <div className="w-full relative overflow-hidden rounded-xl border border-white/10 bg-black/60 backdrop-blur-md shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            {/* Holographic Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-primary/50" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-primary/50" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-primary/50" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-primary/50" />

            <div className="relative z-10 p-6 min-h-[200px] flex flex-col justify-center items-center text-center">
                <AnimatePresence mode="wait">
                    {/* IDLE STATE */}
                    {step === "idle" && (
                        <motion.div
                            key="idle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="space-y-4"
                        >
                            <div className="relative inline-flex group cursor-pointer" onClick={startScan}>
                                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full group-hover:bg-primary/40 transition-all duration-500" />
                                <Scan className="w-12 h-12 text-white relative z-10 group-hover:scale-110 transition-transform duration-500" strokeWidth={1} />
                                <motion.div
                                    className="absolute inset-0 border border-primary/50 rounded-sm"
                                    animate={{
                                        clipPath: ["inset(0 0 100% 0)", "inset(0 0 0 0)", "inset(100% 0 0 0)"],
                                        opacity: [0, 1, 0]
                                    }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                />
                            </div>
                            <div>
                                <h3 className="text-lg font-playfair font-bold text-white uppercase tracking-widest text-shadow-glow">Neural Fit Scanner</h3>
                                <p className="text-[10px] text-primary/80 font-mono mt-1 tracking-wider">v9.2 // BIOMETRIC SYNC_READY</p>
                            </div>
                            <button
                                onClick={startScan}
                                className="px-8 py-2 bg-white/5 hover:bg-primary/20 border border-white/20 hover:border-primary text-white text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 relative overflow-hidden group"
                            >
                                <span className="relative z-10">Initiate Scan</span>
                                <div className="absolute inset-0 bg-primary/10 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                            </button>
                        </motion.div>
                    )}

                    {/* INPUT STATE */}
                    {step === "input" && (
                        <motion.div
                            key="input"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="w-full max-w-xs space-y-6"
                        >
                            <h4 className="text-xs font-bold uppercase tracking-widest text-primary flex items-center justify-center gap-2 border-b border-primary/20 pb-2">
                                <Activity className="w-4 h-4" /> Input Biometrics
                            </h4>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] text-neutral-400 uppercase tracking-wider">Height (cm)</label>
                                    <input
                                        type="number"
                                        value={height}
                                        onChange={(e) => setHeight(e.target.value)}
                                        className="w-full bg-black/50 border border-white/10 focus:border-primary/50 p-2 text-center text-white outline-none font-mono text-sm transition-colors"
                                        placeholder="175"
                                        autoFocus
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] text-neutral-400 uppercase tracking-wider">Weight (kg)</label>
                                    <input
                                        type="number"
                                        value={weight}
                                        onChange={(e) => setWeight(e.target.value)}
                                        className="w-full bg-black/50 border border-white/10 focus:border-primary/50 p-2 text-center text-white outline-none font-mono text-sm transition-colors"
                                        placeholder="70"
                                    />
                                </div>
                            </div>

                            {/* Style Preference Slider */}
                            <div className="space-y-2">
                                <div className="flex justify-between items-center text-[10px] uppercase tracking-wider text-neutral-400">
                                    <span>Fit Preference</span>
                                    <span className="text-primary">{stylePref}</span>
                                </div>
                                <div className="flex gap-2">
                                    {(["slim", "regular", "relaxed"] as StylePref[]).map((pref) => (
                                        <button
                                            key={pref}
                                            onClick={() => setStylePref(pref)}
                                            className={`flex-1 py-2 text-[10px] uppercase tracking-wider border transition-all duration-300 ${stylePref === pref
                                                    ? "bg-primary text-black border-primary font-bold"
                                                    : "bg-transparent text-neutral-500 border-white/10 hover:border-white/30"
                                                }`}
                                        >
                                            {pref}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button
                                onClick={processData}
                                className="w-full py-3 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-primary transition-colors flex items-center justify-center gap-2 group mt-2"
                            >
                                Process Data <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </motion.div>
                    )}

                    {/* SCANNING STATE */}
                    {step === "scanning" && (
                        <motion.div
                            key="scanning"
                            className="w-full flex flex-col items-center justify-center space-y-6"
                        >
                            {/* Matrix Scanning Animation */}
                            <div className="relative w-full max-w-[200px] h-1 bg-neutral-800 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-primary box-shadow-glow"
                                    initial={{ width: "0%" }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 2.2, ease: "easeInOut" }}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-8 w-full max-w-[200px]">
                                <div className="text-center space-y-1">
                                    <p className="text-[10px] text-neutral-500 uppercase">Analysis</p>
                                    <motion.p
                                        animate={{ opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 0.5, repeat: Infinity }}
                                        className="text-xs font-mono text-primary"
                                    >
                                        PROCESSING
                                    </motion.p>
                                </div>
                                <div className="text-center space-y-1">
                                    <p className="text-[10px] text-neutral-500 uppercase">Vector</p>
                                    <motion.p
                                        animate={{ opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }}
                                        className="text-xs font-mono text-primary"
                                    >
                                        MATCHING
                                    </motion.p>
                                </div>
                            </div>

                            <div className="h-12 w-full flex items-center justify-center overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent animate-scan" />
                                <p className="font-mono text-[10px] text-primary/80">OPTIMIZING FIT ALGORITHMS...</p>
                            </div>
                        </motion.div>
                    )}

                    {/* RESULT STATE */}
                    {step === "result" && result && (
                        <motion.div
                            key="result"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="space-y-6 w-full"
                        >
                            <div className="flex flex-col items-center relative">
                                {/* Glowing Ring */}
                                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />

                                <div className="w-20 h-20 rounded-full border border-primary flex items-center justify-center mb-4 bg-black/50 relative z-10 group">
                                    <div className="absolute inset-0 rounded-full border border-primary/30 animate-ping opacity-20" />
                                    <h3 className="text-4xl font-playfair font-bold text-white">{result.size}</h3>
                                </div>

                                <div className="px-4 py-1.5 bg-primary/10 border border-primary/30 rounded-full flex items-center gap-2">
                                    <ShieldCheck className="w-3 h-3 text-primary" />
                                    <p className="text-[10px] font-bold text-primary tracking-widest uppercase">
                                        {result.confidence}% Match
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white/5 p-4 border border-white/5 rounded-lg text-center">
                                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                                    Optimal fit detected for <span className="text-white font-medium">{stylePref}</span> aesthetic.
                                </p>
                            </div>

                            <button
                                onClick={reset}
                                className="w-full text-[10px] text-neutral-500 hover:text-white uppercase tracking-widest transition-colors py-2 border-t border-white/5"
                            >
                                Recalibrate System
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

