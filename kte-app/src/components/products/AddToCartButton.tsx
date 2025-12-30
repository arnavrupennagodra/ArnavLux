"use client";

import { useCart } from "@/context/CartContext";
import { Product } from "@/types/product";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";

export function AddToCartButton({ product }: { product: Product }) {
    const { addToCart } = useCart();
    const [isAdding, setIsAdding] = useState(false);

    const handleAdd = () => {
        setIsAdding(true);
        addToCart(product);
        setTimeout(() => setIsAdding(false), 500);
    };

    return (
        <button
            onClick={handleAdd}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-4 text-lg font-bold text-primary-foreground transition-all hover:bg-primary/90 active:scale-95 disabled:opacity-70"
            disabled={isAdding}
        >
            <ShoppingCart className="h-5 w-5" />
            {isAdding ? "Added!" : "Add to Cart"}
        </button>
    );
}
