"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useState } from "react";
import { Search } from "lucide-react";

export default function TrackingPage() {
    const [orderId, setOrderId] = useState("");
    const [status, setStatus] = useState<"idle" | "searching" | "found">("idle");

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (!orderId) return;
        setStatus("searching");
        setTimeout(() => {
            setStatus("found");
        }, 1500);
    };

    return (
        <div className="flex min-h-screen flex-col bg-black text-white font-sans">
            <Header />
            <main className="flex flex-1 flex-col items-center justify-center px-4 py-32">
                <div className="w-full max-w-lg space-y-12">
                    <div className="text-center">
                        <h1 className="text-4xl font-playfair font-medium mb-4">Track Order</h1>
                        <p className="text-neutral-500 font-light">Enter your reference number to locate your acquisition.</p>
                    </div>

                    <form onSubmit={handleSearch} className="flex border-b border-white/20 pb-2">
                        <input
                            type="text"
                            placeholder="ORDER REF (e.g. ARNV-8X92)"
                            value={orderId}
                            onChange={(e) => setOrderId(e.target.value)}
                            className="flex-1 bg-transparent px-4 py-3 text-white placeholder:text-neutral-700 focus:outline-none font-mono tracking-widest uppercase"
                        />
                        <button type="submit" className="flex items-center gap-2 px-6 font-bold text-xs uppercase tracking-[0.2em] hover:text-primary transition-colors">
                            Locate
                        </button>
                    </form>

                    {status === "searching" && (
                        <div className="text-center text-xs uppercase tracking-widest text-neutral-600 animate-pulse">Accessing Global Logistics...</div>
                    )}

                    {status === "found" && (
                        <div className="p-8 border border-white/10 bg-neutral-900/50 backdrop-blur-md">
                            <div className="flex justify-between items-start mb-8 border-b border-white/5 pb-6">
                                <div>
                                    <h3 className="font-mono text-sm text-primary mb-1">REF: {orderId}</h3>
                                    <p className="text-xs uppercase tracking-wider text-neutral-500">Premium Shipping</p>
                                </div>
                                <span className="px-3 py-1 bg-white/10 text-[10px] uppercase tracking-widest">In Transit</span>
                            </div>

                            <div className="space-y-6 relative border-l border-white/10 ml-2 pl-8 pb-2">
                                <div className="relative">
                                    <div className="absolute -left-[37px] top-1 w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_#D4AF37]" />
                                    <p className="text-sm font-medium text-white mb-1">Departed Atelier</p>
                                    <p className="text-xs text-neutral-600 uppercase tracking-wider">Milan, IT - 4 Hours ago</p>
                                </div>
                                <div className="relative opacity-50">
                                    <div className="absolute -left-[37px] top-1 w-2 h-2 rounded-full bg-white/20" />
                                    <p className="text-sm font-medium text-white mb-1">International Sort</p>
                                    <p className="text-xs text-neutral-600 uppercase tracking-wider">Est. Tomorrow</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}
