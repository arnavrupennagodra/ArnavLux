"use client";

import { useWishlist } from "@/context/WishlistContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import ProductCard from "@/components/products/ProductCard";
import Link from "next/link";
import Image from "next/image";
import { Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";

export default function WishlistPage() {
    const { items, removeFromWishlist } = useWishlist();
    const { addToCart } = useCart();
    const { showToast } = useToast();

    const moveToCart = (product: any) => {
        addToCart(product);
        showToast("Moved to cart", "success");
        removeFromWishlist(product.id);
    };

    return (
        <div className="flex min-h-screen flex-col bg-black text-white selection:bg-primary selection:text-black">
            <Header />

            <main className="container mx-auto flex-1 px-4 py-32">
                <h1 className="text-4xl md:text-5xl font-playfair font-bold mb-12 text-center text-primary tracking-widest">
                    ENCRYPTED VAULT
                </h1>

                {items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center border border-white/5 bg-white/5 backdrop-blur-sm rounded-2xl p-12">
                        <div className="w-20 h-20 rounded-full bg-black flex items-center justify-center mb-6 border border-primary/20">
                            <ShoppingBag className="w-8 h-8 text-primary" />
                        </div>
                        <h2 className="text-xl font-bold mb-2 font-playfair uppercase tracking-widest text-white">
                            Vault Empty
                        </h2>
                        <p className="text-neutral-400 font-light mb-8 max-w-sm">
                            No artifacts secured. Begin your acquisition protocol.
                        </p>
                        <Link href="/products" className="px-8 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-primary transition-colors">
                            Explore Collections
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {items.map((item) => (
                            <div key={item.id} className="group relative">
                                <Link href={`/products/${item.id}`} className="block relative aspect-[3/4] bg-neutral-900 mb-4 overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                                    />
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            removeFromWishlist(item.id);
                                        }}
                                        className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md text-white hover:text-red-500 transition-colors rounded-full"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </Link>

                                <div>
                                    <h3 className="font-playfair text-lg text-white mb-1 truncate">{item.name}</h3>
                                    <div className="flex justify-between items-center">
                                        <p className="text-neutral-400 text-sm">${item.price.toLocaleString()}</p>
                                        <button
                                            onClick={() => moveToCart(item)}
                                            className="text-xs font-bold uppercase tracking-widest text-primary hover:text-white transition-colors"
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
