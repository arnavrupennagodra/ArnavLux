"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, ShoppingBag, ArrowRight, Loader2, RefreshCcw } from "lucide-react";
import { products } from "@/data/products";
import Link from "next/link";
import { Product } from "@/types/product";

type Question = {
    id: string;
    text: string;
    options: { label: string; value: string; tags: string[] }[];
};

const QUESTIONS: Question[] = [
    {
        id: "occasion",
        text: "What is the occasion?",
        options: [
            { label: "Black Tie Gala", value: "formal", tags: ["Suits", "Accessories", "Footwear"] },
            { label: "Business Professional", value: "business", tags: ["Suits", "Shirts", "Pants"] },
            { label: "Casual Luxury", value: "casual", tags: ["T-Shirts", "Accessories", "Footwear"] },
            { label: "Gift for Someone", value: "gift", tags: ["Accessories", "Shirts"] },
        ],
    },
    {
        id: "style",
        text: "How would you describe the desired aesthetic?",
        options: [
            { label: "Timeless Classic", value: "classic", tags: ["velvet", "tuxedo", "oxford", "silk", "gold"] },
            { label: "Modern Minimalist", value: "modern", tags: ["charcoal", "navy", "white", "black", "leather"] },
            { label: "Bold Statement", value: "bold", tags: ["obsidian", "monogram", "platinum", "double-breasted"] },
        ],
    },
];

export function ConciergeInterface() {
    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState(0); // 0: Start, 1..N: Questions, 99: Loading, 100: Results
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [recommendations, setRecommendations] = useState<Product[]>([]);

    const chatContainerRef = useRef<HTMLDivElement>(null);

    // Listen for custom open event (e.g. from Header)
    useEffect(() => {
        const handleOpen = () => setIsOpen(true);
        window.addEventListener("open-concierge", handleOpen);
        return () => window.removeEventListener("open-concierge", handleOpen);
    }, []);

    const handleAnswer = (questionId: string, value: string) => {
        setAnswers((prev) => ({ ...prev, [questionId]: value }));

        if (step < QUESTIONS.length) {
            setStep((prev) => prev + 1);
        } else {
            generateRecommendations();
        }
    };

    const generateRecommendations = () => {
        setStep(99); // Loading state

        // Simulate AI "thinking" time
        setTimeout(() => {
            const occasion = answers["occasion"];
            const style = answers["style"];

            // Simple Logic using the selected options' tags implicitly or explicitly
            // Let's rely on string matching against product descriptions/categories for this "AI" layer

            const occasionTags = QUESTIONS[0].options.find(o => o.value === occasion)?.tags || [];
            const styleTags = QUESTIONS[1].options.find(o => o.value === style)?.tags || [];

            const scores = products.map(product => {
                let score = 0;

                // Category matching (Strong signal)
                if (occasionTags.includes(product.category)) score += 5;

                // Keyword matching in description/name (Subtle signal)
                const text = (product.name + " " + product.description).toLowerCase();
                styleTags.forEach(tag => {
                    if (text.includes(tag.toLowerCase())) score += 3;
                });

                return { product, score };
            });

            // Sort by score and pick top 3
            const topPicks = scores
                .sort((a, b) => b.score - a.score)
                .slice(0, 3)
                .map(item => item.product);

            setRecommendations(topPicks);
            setStep(100);
        }, 1500);
    };

    const resetConcierge = () => {
        setStep(1); // Start directly at first question
        setAnswers({});
        setRecommendations([]);
    };

    // Auto-scroll chat
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [step]);

    return (
        <>
            {/* Reduced Z-index to not block other modals if any, but high enough to float */}
            <div className="fixed bottom-8 left-8 z-40 flex flex-col items-start gap-4 pointer-events-none">

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                            className="bg-black/95 backdrop-blur-xl border border-white/20 rounded-none w-[350px] md:w-[400px] shadow-[0_0_50px_-10px_rgba(255,255,255,0.1)] overflow-hidden pointer-events-auto flex flex-col max-h-[600px]"
                        >
                            {/* Header */}
                            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-neutral-900 border border-white/20 flex items-center justify-center">
                                        <div className="w-1 h-1 bg-white rounded-full animate-ping" />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-playfair font-bold text-white uppercase tracking-widest">Style Protocol <span className="text-primary text-[10px]">v9</span></h3>
                                        <p className="text-[10px] text-gray-400 font-mono uppercase">System Active</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="text-gray-400 hover:text-white transition-colors"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {/* Chat Area */}
                            <div ref={chatContainerRef} className="p-4 flex-1 overflow-y-auto space-y-4 min-h-[300px] custom-scrollbar font-mono text-xs">
                                {/* Initial Greeting */}
                                <div className="flex gap-3">
                                    <div className="w-6 h-6 rounded-none bg-white/10 flex-shrink-0" />
                                    <div className="bg-white/5 p-3 border border-white/5 text-gray-300">
                                        <p>Protocol Initiated. I am ready to optimize your selection.</p>
                                    </div>
                                </div>

                                {/* Step 0: Start */}
                                {step === 0 && (
                                    <div className="flex justify-center pt-4">
                                        <button
                                            onClick={() => setStep(1)}
                                            className="px-6 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-colors border border-transparent hover:border-white"
                                        >
                                            Initiate Sequence
                                        </button>
                                    </div>
                                )}

                                {/* Questions Flow */}
                                {step >= 1 && step <= QUESTIONS.length && (
                                    <>
                                        {QUESTIONS.slice(0, step).map((q, idx) => (
                                            <div key={q.id} className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                                                <div className="flex gap-3">
                                                    <div className="w-6 h-6 rounded-none bg-white/10 flex-shrink-0" />
                                                    <div className="bg-white/5 p-3 border border-white/5 text-gray-300">
                                                        <p>{q.text}</p>
                                                    </div>
                                                </div>

                                                {/* Options - Only show if current step or answered */}
                                                {(step === idx + 1) && (
                                                    <div className="flex flex-wrap gap-2 pl-9">
                                                        {q.options.map((option) => (
                                                            <button
                                                                key={option.value}
                                                                onClick={() => handleAnswer(q.id, option.value)}
                                                                className="px-3 py-1.5 border border-white/20 text-gray-400 hover:border-white hover:text-white transition-all uppercase tracking-wider"
                                                            >
                                                                [{option.label}]
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}

                                                {/* Show selected answer as user bubble */}
                                                {answers[q.id] && (
                                                    <div className="flex gap-3 flex-row-reverse">
                                                        <div className="w-6 h-6 rounded-full bg-white flex-shrink-0 text-black flex items-center justify-center text-[8px] font-bold">ID</div>
                                                        <div className="bg-primary/10 p-3 border border-primary/20 text-white">
                                                            <p>{q.options.find(o => o.value === answers[q.id])?.label}</p>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </>
                                )}

                                {/* Loading State */}
                                {step === 99 && (
                                    <div className="flex gap-3 animate-in fade-in">
                                        <div className="w-6 h-6 rounded-none bg-white/10 flex-shrink-0" />
                                        <div className="flex items-center gap-2 text-primary font-mono">
                                            <Loader2 className="w-3 h-3 animate-spin" />
                                            <span>Running Algorithms...</span>
                                        </div>
                                    </div>
                                )}

                                {/* Results */}
                                {step === 100 && (
                                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                        <div className="flex gap-3">
                                            <div className="w-6 h-6 rounded-none bg-white/10 flex-shrink-0" />
                                            <div className="bg-white/5 p-3 border border-white/5 text-gray-300">
                                                <p>Sequence Complete. Optimal artifacts identified:</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 gap-3 pl-9">
                                            {recommendations.map((product) => (
                                                <Link href={`/products/${product.id}`} key={product.id} className="block group">
                                                    <div className="flex gap-3 bg-white/5 p-2 border border-white/10 hover:border-primary/50 transition-colors">
                                                        <div className="w-16 h-16 bg-gray-800 overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-500">
                                                            {/* Actual img implementation would go here, using a div for now to be safe on load */}
                                                            <img src={product.image} alt={product.name} className="object-cover w-full h-full" />
                                                        </div>
                                                        <div className="flex-1 flex flex-col justify-center">
                                                            <h4 className="text-xs font-bold text-white uppercase tracking-wider group-hover:text-primary transition-colors">{product.name}</h4>
                                                            <p className="text-[10px] text-gray-500 font-mono">${product.price.toLocaleString()}</p>
                                                        </div>
                                                        <div className="flex items-center pr-2">
                                                            <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-primary transition-colors" />
                                                        </div>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>

                                        <div className="flex justify-center pt-2 pb-4">
                                            <button
                                                onClick={resetConcierge}
                                                className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-gray-500 hover:text-white transition-colors"
                                            >
                                                <RefreshCcw size={12} />
                                                Restart Protocol
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Floating Button */}
                <motion.button
                    layout
                    onClick={() => setIsOpen(!isOpen)}
                    className="group bg-white text-black h-12 md:h-14 pl-4 pr-5 rounded-none hover:bg-primary transition-colors duration-300 pointer-events-auto flex items-center gap-3 border border-transparent hover:border-white"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <div className="relative">
                        <div className="w-8 h-8 bg-black flex items-center justify-center text-white">
                            {isOpen ? <X size={16} /> : <MessageSquare size={16} />}
                        </div>
                    </div>
                    <span className="font-playfair font-bold text-sm hidden md:block uppercase tracking-widest group-hover:text-white transition-colors">
                        {isOpen ? "Terminate" : "Style Protocol"}
                    </span>
                </motion.button>
            </div>
        </>
    );
}
