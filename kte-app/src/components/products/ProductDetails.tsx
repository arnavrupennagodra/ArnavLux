"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Star, Shield, Truck, Heart, ArrowLeft, X } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useState, useEffect } from "react";
import { ProductVisuals } from "@/components/products/ProductVisuals";
import { SizeGuide } from "@/components/products/SizeGuide";
import { useHistory } from "@/context/HistoryContext";
import RelatedProducts from "@/components/products/RelatedProducts";
import RecentlyViewed from "@/components/products/RecentlyViewed";
import ThreeDViewer from "@/components/products/ThreeDViewer";
import { NeuralFitScanner } from "@/components/products/NeuralFitScanner";
import { TheAtelier, AtelierState } from "@/components/products/TheAtelier";

const CLOTHING_SIZES = ["S", "M", "L", "XL", "XXL", "3XL", "4XL", "5XL"];
const FOOTWEAR_SIZES = ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"];

const CLOTHING_CATEGORIES = ["Suits", "Shirts", "T-Shirts", "Outerwear", "Pants", "Footwear"];

export default function ProductDetails({ product }: { product: Product }) {
    const { addToCart } = useCart();
    const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
    const { addToHistory } = useHistory();
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [is3DOpen, setIs3DOpen] = useState(false);
    const [atelierState, setAtelierState] = useState<AtelierState>({ isActive: false, fabric: null, monogram: "" });

    useEffect(() => {
        addToHistory(product);
    }, [product, addToHistory]);

    const showSizeSelector = CLOTHING_CATEGORIES.includes(product.category);

    const handleAddToCart = () => {
        if (showSizeSelector && !selectedSize) {
            return;
        }

        // In a real app, we'd pass atelierState to a more complex cart item structure
        if (atelierState.isActive) {
            console.log("Adding bespoke item:", atelierState);
        }

        addToCart(product, selectedSize || undefined);
    };

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Back Button */}
            <Link
                href="/products"
                className="fixed top-24 left-4 md:left-8 z-[100] flex items-center gap-2 text-sm font-inter uppercase tracking-widest text-white/50 hover:text-white transition-colors mix-blend-difference bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 cursor-pointer pointer-events-auto"
            >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden md:inline">Back to Collection</span>
            </Link>
            <div className="grid lg:grid-cols-2 min-h-screen">
                {/* Immersive Visuals (Sticky) */}
                <ProductVisuals image={product.image} name={product.name} />

                {/* Product Details (Scrollable) */}
                <div className="flex flex-col justify-center px-6 py-12 lg:px-20 lg:py-24">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                                {product.category}
                            </span>
                            <div className="h-px flex-1 bg-white/10" />
                            <div className="flex items-center gap-1 text-primary">
                                <Star className="w-3 h-3 fill-primary" />
                                <span className="text-xs font-mono">{product.rating}</span>
                            </div>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-playfair font-medium mb-8 leading-[1.1]">
                            {product.name}
                        </h1>

                        <div className="flex items-baseline gap-4 mb-8">
                            <span className="text-4xl font-light font-inter">
                                ${product.price.toLocaleString()}
                            </span>
                            <span className="text-sm text-neutral-500 uppercase tracking-wider">
                                USD
                            </span>
                        </div>

                        {/* Size Selector */}
                        {showSizeSelector && (
                            <div className="mb-8">
                                <div className="flex items-center justify-between mb-4">
                                    <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">Select Size</p>
                                    <SizeGuide category={product.category} />
                                </div>
                                <div className="flex flex-wrap gap-6 items-center">
                                    {(product.category === "Footwear" ? FOOTWEAR_SIZES : CLOTHING_SIZES).map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`text-sm tracking-widest transition-all duration-300 relative group py-1 ${selectedSize === size
                                                ? "text-white font-bold"
                                                : "text-neutral-500 hover:text-white"
                                                }`}
                                        >
                                            {size}
                                            <span className={`absolute bottom-0 left-0 w-full h-px bg-white transition-all duration-300 ${selectedSize === size ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                                                }`} />
                                        </button>
                                    ))}
                                </div>
                                <div className="mt-8">
                                    <NeuralFitScanner onSizeRecommend={setSelectedSize} />
                                </div>
                            </div>
                        )}

                        {/* The Atelier Integration */}
                        <div className="mb-10">
                            <TheAtelier onChange={setAtelierState} />
                        </div>

                        <div className="flex flex-col gap-4 mb-12">
                            <div className="flex gap-4">
                                <button
                                    onClick={handleAddToCart}
                                    disabled={showSizeSelector && !selectedSize}
                                    className={`flex-1 py-5 font-bold uppercase tracking-widest text-sm transition-all duration-300 ${showSizeSelector && !selectedSize
                                        ? "bg-neutral-800 text-neutral-500 cursor-not-allowed"
                                        : "bg-white text-black hover:bg-primary hover:text-white"
                                        }`}
                                >
                                    {showSizeSelector && !selectedSize ? "Select Size" : "Add to Cart"}
                                </button>
                                <button
                                    onClick={() => isInWishlist(product.id) ? removeFromWishlist(product.id) : addToWishlist(product)}
                                    className={`w-16 flex items-center justify-center border transition-colors duration-300 ${isInWishlist(product.id) ? "border-primary bg-primary text-black" : "border-white/20 text-white hover:bg-white/5"}`}
                                >
                                    <Heart className={`w-5 h-5 ${isInWishlist(product.id) ? "fill-black" : ""}`} />
                                </button>
                            </div>
                            <button
                                onClick={() => setIs3DOpen(true)}
                                className="w-full py-5 border border-white/20 text-white font-bold uppercase tracking-widest text-sm hover:bg-white/5 transition-colors duration-300"
                            >
                                View in 3D Space
                            </button>
                        </div>

                        <p className="text-neutral-400 text-lg font-light leading-relaxed mb-12 max-w-md">
                            {product.description}
                        </p>

                        {(product.fabric || product.care) && (
                            <div className="mb-12 border-t border-white/10 pt-8 space-y-4">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-white">Materials & Care</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    {product.fabric && (
                                        <div>
                                            <p className="text-xs text-neutral-500 uppercase tracking-widest mb-1">Fabric</p>
                                            <p className="text-sm text-neutral-300">{product.fabric}</p>
                                        </div>
                                    )}
                                    {product.care && (
                                        <div>
                                            <p className="text-xs text-neutral-500 uppercase tracking-widest mb-1">Care</p>
                                            <p className="text-sm text-neutral-300">{product.care}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/10">
                            <div className="flex flex-col gap-2">
                                <Truck className="w-5 h-5 text-neutral-500" />
                                <span className="text-xs uppercase tracking-wider text-neutral-400">Global Shipping</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <Shield className="w-5 h-5 text-neutral-500" />
                                <span className="text-xs uppercase tracking-wider text-neutral-400">Authenticity Guaranteed</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <RelatedProducts currentProduct={product} />
            <RecentlyViewed />
            {/* 3D Viewer Modal */}
            {is3DOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4">
                    <button
                        onClick={() => setIs3DOpen(false)}
                        className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
                    >
                        <X className="w-8 h-8" />
                    </button>
                    <div className="w-full max-w-4xl h-[60vh] border border-white/10 rounded-2xl overflow-hidden relative bg-black">
                        <div className="absolute top-4 left-6 z-10">
                            <h3 className="text-white font-playfair text-xl">Holographic Preview</h3>
                            <p className="text-primary text-xs uppercase tracking-widest">Model: {product.name}</p>
                        </div>
                        <ThreeDViewer />
                    </div>
                </div>
            )}
        </div>
    );
}
