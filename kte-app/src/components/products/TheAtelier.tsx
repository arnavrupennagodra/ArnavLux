"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Type, Layers } from "lucide-react";

export type AtelierState = {
    isActive: boolean;
    fabric: string | null;
    monogram: string;
};

interface TheAtelierProps {
    onChange: (state: AtelierState) => void;
}

const FABRICS = [
    { id: "nano-carbon", name: "Nanocarbon Mesh", price: 150, desc: "Ultra-lightweight, bullet-resistant weave." },
    { id: "digital-silk", name: "Digital Silk", price: 120, desc: "Programmable surface capable of color shifts." },
    { id: "vantablack", name: "Vantablack Coating", price: 200, desc: "Absorbs 99.96% of visible light." },
    { id: "smart-wool", name: "Smart Wool V9", price: 100, desc: "Temperature regulating with active vents." },
];

export function TheAtelier({ onChange }: TheAtelierProps) {
    const [isActive, setIsActive] = useState(false);
    const [selectedFabric, setSelectedFabric] = useState<string | null>(null);
    const [monogram, setMonogram] = useState("");

    const updateParent = (active: boolean, fab: string | null, mono: string) => {
        onChange({ isActive: active, fabric: fab, monogram: mono });
    };

    const toggleActive = () => {
        const newState = !isActive;
        setIsActive(newState);
        if (!newState) {
            setSelectedFabric(null);
            setMonogram("");
            updateParent(false, null, "");
        } else {
            updateParent(true, selectedFabric, monogram);
        }
    };

    const handleFabricSelect = (id: string) => {
        setSelectedFabric(id);
        updateParent(isActive, id, monogram);
    };

    const handleMonogramChange = (val: string) => {
        // Limit to 3 chars
        if (val.length <= 3) {
            const upper = val.toUpperCase();
            setMonogram(upper);
            updateParent(isActive, selectedFabric, upper);
        }
    };

    return (
        <div className={`border rounded-xl transition-colors duration-500 overflow-hidden ${isActive ? "border-cyan-500/50 bg-cyan-950/10" : "border-white/10 bg-white/5"}`}>

            {/* Header / Toggle */}
            <div className="p-4 flex items-center justify-between cursor-pointer" onClick={toggleActive}>
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg transition-colors ${isActive ? "bg-cyan-500 text-black" : "bg-neutral-800 text-neutral-400"}`}>
                        <Sparkles size={18} />
                    </div>
                    <div>
                        <h3 className={`font-playfair text-lg transition-colors ${isActive ? "text-cyan-400" : "text-white"}`}>
                            The Atelier
                        </h3>
                        <p className="text-xs text-neutral-500 uppercase tracking-wider">
                            {isActive ? "Bespoke Mode Active" : "Standard Configuration"}
                        </p>
                    </div>
                </div>

                <div className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${isActive ? "bg-cyan-500" : "bg-neutral-700"}`}>
                    <motion.div
                        className="w-4 h-4 rounded-full bg-white shadow-sm"
                        animate={{ x: isActive ? 24 : 0 }}
                    />
                </div>
            </div>

            {/* Content */}
            <AnimatePresence>
                {isActive && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="p-6 pt-0 border-t border-cyan-500/20 mt-2">

                            {/* Fabric Section */}
                            <div className="mb-6 mt-6">
                                <div className="flex items-center gap-2 mb-3 text-cyan-200 text-xs font-bold uppercase tracking-widest">
                                    <Layers size={12} />
                                    <span>Select Proprietary Material</span>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {FABRICS.map(f => (
                                        <div
                                            key={f.id}
                                            onClick={() => handleFabricSelect(f.id)}
                                            className={`p-3 rounded border cursor-pointer transition-all ${selectedFabric === f.id
                                                ? "bg-cyan-500/20 border-cyan-500"
                                                : "bg-black/40 border-white/5 hover:border-white/20"}`}
                                        >
                                            <div className="flex justify-between items-start mb-1">
                                                <span className={`text-sm font-medium ${selectedFabric === f.id ? "text-cyan-300" : "text-white"}`}>
                                                    {f.name}
                                                </span>
                                                <span className="text-xs text-neutral-400">+${f.price}</span>
                                            </div>
                                            <p className="text-[10px] text-neutral-500 leading-tight">{f.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Monogram Section */}
                            <div>
                                <div className="flex items-center gap-2 mb-3 text-cyan-200 text-xs font-bold uppercase tracking-widest">
                                    <Type size={12} />
                                    <span>Holo-Monogram</span>
                                </div>
                                <div className="flex gap-4">
                                    <input
                                        type="text"
                                        value={monogram}
                                        onChange={(e) => handleMonogramChange(e.target.value)}
                                        placeholder="XYZ"
                                        className="w-24 bg-black/40 border border-white/10 rounded p-2 text-center text-xl font-mono tracking-widest text-cyan-400 focus:outline-none focus:border-cyan-500 uppercase placeholder-neutral-700"
                                    />
                                    <div className="flex-1 text-[10px] text-neutral-500 italic leading-relaxed">
                                        Initials will be embedded into the garment's metadata and laser-projected on the inner lining.
                                        <br />
                                        <span className="text-cyan-500/70">Preview available in AR View.</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
