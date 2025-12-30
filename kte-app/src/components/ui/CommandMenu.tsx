"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowRight, Home, Image as ImageIcon, Phone, Info, ShoppingBag } from "lucide-react";
import { products } from "@/data/products";
import Link from "next/link";
import { useRouter } from "next/navigation";

type SearchResult = {
    type: "product" | "page";
    id: string;
    title: string;
    subtitle: string;
    url: string;
    icon?: React.ReactNode;
    image?: string;
};

const STATIC_PAGES: SearchResult[] = [
    { type: "page", id: "home", title: "Home", subtitle: "Main Dashboard", url: "/", icon: <Home size={14} /> },
    { type: "page", id: "gallery", title: "Gallery", subtitle: "Visual Archives", url: "/gallery", icon: <ImageIcon size={14} /> },
    { type: "page", id: "about", title: "About Us", subtitle: "Brand Protocol", url: "/about", icon: <Info size={14} /> },
    { type: "page", id: "contact", title: "Contact", subtitle: "Communication Channels", url: "/contact", icon: <Phone size={14} /> },
    { type: "page", id: "cart", title: "Cart", subtitle: "Active Requisitions", url: "/cart", icon: <ShoppingBag size={14} /> },
];

import { useSound } from "@/context/SoundContext";

export function CommandMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<SearchResult[]>(STATIC_PAGES);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [isListening, setIsListening] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();
    const { playSound } = useSound();

    const startListening = () => {
        if (!("webkitSpeechRecognition" in window)) {
            alert("Voice Protocol not supported in this environment.");
            return;
        }

        playSound("on");

        const SpeechRecognition = (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = "en-US";

        recognition.onstart = () => {
            setIsListening(true);
        };

        recognition.onend = () => {
            setIsListening(false);
            if (!query) playSound("error"); // Optional feedback
        };

        recognition.onresult = (event: any) => {
            playSound("success");
            const transcript = event.results[0][0].transcript;
            setQuery(transcript);

            // Normalize command
            const cmd = transcript.toLowerCase();

            // Direct Navigation Map
            if (cmd.includes("home")) handleNavigate("/");
            else if (cmd.includes("collection") || cmd.includes("shop")) handleNavigate("/products");
            else if (cmd.includes("new arrival")) handleNavigate("/products?sort=new");
            else if (cmd.includes("best seller")) handleNavigate("/products?sort=best");
            else if (cmd.includes("gallery")) handleNavigate("/gallery");
            else if (cmd.includes("about")) handleNavigate("/about");
            else if (cmd.includes("concierge") || cmd.includes("contact")) handleNavigate("/contact");
            else if (cmd.includes("cart") || cmd.includes("bag")) handleNavigate("/cart");
        };

        recognition.start();
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                // Toggle sound
                if (!isOpen) playSound("on");
                setIsOpen((prev) => !prev);
            }
            if (e.key === "Escape") {
                setIsOpen(false);
            }
            // Voice Shortcut: Ctrl+Space (Optional)
            if ((e.metaKey || e.ctrlKey) && e.code === "Space") {
                e.preventDefault();
                if (!isOpen) setIsOpen(true);
                startListening();
            }
        };

        const handleOpenEvent = () => setIsOpen(true);

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("open-command-menu", handleOpenEvent);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("open-command-menu", handleOpenEvent);
        };
    }, [isOpen]);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isOpen]);

    useEffect(() => {
        if (!query) {
            setResults(STATIC_PAGES);
            return;
        }

        const lowerQuery = query.toLowerCase();

        // Filter Pages
        const matchedPages = STATIC_PAGES.filter(p =>
            p.title.toLowerCase().includes(lowerQuery)
        );

        // Filter Products
        const matchedProducts: SearchResult[] = products
            .filter(p => p.name.toLowerCase().includes(lowerQuery) || p.category.toLowerCase().includes(lowerQuery))
            .slice(0, 5)
            .map(p => ({
                type: "product",
                id: p.id,
                title: p.name,
                subtitle: `$${p.price.toLocaleString()} • ${p.category}`,
                url: `/products/${p.id}`,
                image: p.image
            }));

        setResults([...matchedPages, ...matchedProducts]);
        setSelectedIndex(0);
    }, [query]);

    const handleNavigate = (url: string) => {
        setIsOpen(false);
        setQuery("");
        router.push(url);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setSelectedIndex(prev => (prev + 1) % results.length);
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setSelectedIndex(prev => (prev - 1 + results.length) % results.length);
        } else if (e.key === "Enter") {
            e.preventDefault();
            if (results[selectedIndex]) {
                handleNavigate(results[selectedIndex].url);
            }
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[200] flex items-start justify-center pt-[10vh] px-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 shadow-2xl overflow-hidden rounded-xl flex flex-col max-h-[70vh]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Search Bar */}
                        <div className="flex items-center px-4 py-4 border-b border-white/10 relative overflow-hidden">
                            {/* Listening Visual */}
                            {isListening && (
                                <div className="absolute inset-0 bg-primary/10 flex items-center justify-end pr-16 pointer-events-none">
                                    <span className="text-primary font-mono text-xs animate-pulse tracking-widest uppercase">Sonic Command Active...</span>
                                </div>
                            )}

                            <Search className="w-5 h-5 text-gray-400 mr-3" />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                                placeholder={isListening ? "Listening..." : "Search commands (Ctrl+K) or use Voice..."}
                                className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none text-lg font-mono relative z-10"
                            />

                            {/* Mic Button */}
                            <button
                                onClick={startListening}
                                className={`p-2 rounded-full transition-all duration-300 mr-4 ${isListening ? "bg-red-500/20 text-red-500 animate-pulse" : "hover:bg-white/10 text-gray-400 hover:text-white"}`}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" x2="12" y1="19" y2="22" /></svg>
                            </button>

                            <div className="flex items-center gap-2">
                                <span className="text-[10px] uppercase text-gray-600 font-bold tracking-widest border border-white/10 px-2 py-1 rounded">ESC</span>
                            </div>
                        </div>

                        {/* Results */}
                        <div className="overflow-y-auto p-2">
                            {results.length === 0 ? (
                                <div className="p-8 text-center text-gray-500 font-mono text-sm">
                                    No modules found matching query.
                                </div>
                            ) : (
                                <div className="flex flex-col gap-1">
                                    {results.map((result, index) => (
                                        <button
                                            key={`${result.type}-${result.id}`}
                                            onClick={() => handleNavigate(result.url)}
                                            onMouseEnter={() => setSelectedIndex(index)}
                                            className={`flex items-center p-3 rounded-lg text-left transition-colors duration-200 group ${index === selectedIndex ? "bg-white/10" : "hover:bg-white/5"
                                                }`}
                                        >
                                            <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center mr-4 border border-white/10 flex-shrink-0 overflow-hidden">
                                                {result.image ? (
                                                    <img src={result.image} alt="" className="w-full h-full object-cover" />
                                                ) : (
                                                    <span className="text-gray-400 group-hover:text-white transition-colors">{result.icon}</span>
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between">
                                                    <span className={`text-sm font-bold tracking-wide ${index === selectedIndex ? "text-white" : "text-gray-300"}`}>
                                                        {result.title}
                                                    </span>
                                                    {index === selectedIndex && (
                                                        <ArrowRight className="w-4 h-4 text-white/50" />
                                                    )}
                                                </div>
                                                <div className="text-xs text-gray-500 font-mono mt-0.5">
                                                    {result.subtitle}
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer Hints */}
                        <div className="bg-white/5 border-t border-white/10 px-4 py-2 flex items-center justify-between text-[10px] text-gray-500 font-mono uppercase tracking-wider">
                            <div className="flex gap-4">
                                <span>↑↓ Navigate</span>
                                <span>↵ Select</span>
                            </div>
                            <div className="flex gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-500/50 animate-pulse" />
                                <span>System Online</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
