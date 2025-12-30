"use client";

import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";
import { Product } from "@/types/product";

interface HistoryContextType {
    recentlyViewed: Product[];
    addToHistory: (product: Product) => void;
    clearHistory: () => void;
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

export function HistoryProvider({ children }: { children: ReactNode }) {
    const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("arnvlux-history");
        if (saved) {
            try {
                setRecentlyViewed(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse history", e);
            }
        }
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("arnvlux-history", JSON.stringify(recentlyViewed));
        }
    }, [recentlyViewed, isLoaded]);

    const addToHistory = useCallback((product: Product) => {
        setRecentlyViewed((prev) => {
            // Remove if already exists to move it to the top (front)
            const filtered = prev.filter((p) => p.id !== product.id);
            // Add to front, limit to 10 items
            return [product, ...filtered].slice(0, 10);
        });
    }, []);

    const clearHistory = useCallback(() => {
        setRecentlyViewed([]);
    }, []);

    return (
        <HistoryContext.Provider value={{ recentlyViewed, addToHistory, clearHistory }}>
            {children}
        </HistoryContext.Provider>
    );
}

export function useHistory() {
    const context = useContext(HistoryContext);
    if (context === undefined) {
        throw new Error("useHistory must be used within a HistoryProvider");
    }
    return context;
}
