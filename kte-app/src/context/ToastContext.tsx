"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, X } from "lucide-react";

interface Toast {
    id: string;
    message: string;
    type?: "success" | "error" | "info";
}

interface ToastContextType {
    showToast: (message: string, type?: "success" | "error" | "info") => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const showToast = useCallback((message: string, type: "success" | "error" | "info" = "success") => {
        const id = Math.random().toString(36).substring(2, 9);
        setToasts((prev) => [...prev, { id, message, type }]);

        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 3000);
    }, []);

    const removeToast = (id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div className="fixed bottom-0 right-0 p-6 z-[100] flex flex-col gap-2 pointer-events-none">
                <AnimatePresence>
                    <AnimatePresence>
                        {toasts.map((toast) => (
                            <motion.div
                                key={toast.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
                                className="bg-black/95 border border-primary/30 text-white p-5 shadow-[0_0_20px_-5px_rgba(255,255,255,0.1)] flex items-start gap-4 min-w-[320px] pointer-events-auto backdrop-blur-xl relative overflow-hidden group"
                            >
                                <div className={`absolute top-0 left-0 w-1 h-full ${toast.type === "error" ? "bg-red-500" : "bg-primary"}`} />
                                <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent pointer-events-none" />

                                <div className={`mt-0.5 ${toast.type === "error" ? "text-red-500" : "text-primary"}`}>
                                    {toast.type === "error" ? <X className="w-5 h-5" /> : <CheckCircle className="w-5 h-5" />}
                                </div>
                                <div className="flex-1">
                                    <h4 className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${toast.type === "error" ? "text-red-500" : "text-primary"}`}>
                                        {toast.type === "error" ? "SYSTEM ERROR" : "ACTION CONFIRMED"}
                                    </h4>
                                    <p className="text-xs font-mono text-gray-300 leading-relaxed">{toast.message}</p>
                                </div>
                                <button
                                    onClick={() => removeToast(toast.id)}
                                    className="text-white/20 hover:text-white transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);
    if (context === undefined) {
        throw new Error("useToast must be used within a ToastProvider");
    }
    return context;
}
