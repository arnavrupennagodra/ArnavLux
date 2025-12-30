"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Product } from "@/types/product";

interface CartItem extends Product {
    quantity: number;
    size?: string;
    color?: string;
}

interface CartContextType {
    items: CartItem[];
    addToCart: (product: Product, size?: string, color?: string) => void;
    removeFromCart: (productId: string, size?: string, color?: string) => void;
    updateQuantity: (productId: string, quantity: number, size?: string, color?: string) => void;
    clearCart: () => void;
    itemCount: number;
    total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem("arnvlux-cart");
        if (saved) {
            try {
                setItems(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse cart", e);
            }
        }
        setIsLoaded(true);
    }, []);

    // Save to local storage on change
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("arnvlux-cart", JSON.stringify(items));
        }
    }, [items, isLoaded]);

    const addToCart = (product: Product, size?: string, color?: string) => {
        setItems((current) => {
            const existing = current.find((item) => item.id === product.id && item.size === size && item.color === color);
            if (existing) {
                return current.map((item) =>
                    item.id === product.id && item.size === size && item.color === color
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...current, { ...product, quantity: 1, size, color }];
        });
    };

    const removeFromCart = (productId: string, size?: string, color?: string) => {
        setItems((current) => current.filter((item) => !(item.id === productId && item.size === size && item.color === color)));
    };

    const updateQuantity = (productId: string, quantity: number, size?: string, color?: string) => {
        if (quantity < 1) return;
        setItems((current) =>
            current.map((item) =>
                item.id === productId && item.size === size && item.color === color ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => setItems([]);

    const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
    const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                items,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                itemCount,
                total,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
