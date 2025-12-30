"use client";

import { useCart } from "@/context/CartContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
    const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();

    return (
        <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
            <Header />

            <main className="container mx-auto flex-1 px-4 py-8">
                <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground">Shopping Cart</h1>

                {items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center">
                        <div className="mb-4 text-6xl">🛒</div>
                        <h2 className="text-2xl font-semibold">Your cart is empty</h2>
                        <p className="mb-8 text-muted-foreground">Looks like you haven't added any spare parts yet.</p>
                        <Link href="/products" className="rounded-full bg-primary px-8 py-3 font-medium text-primary-foreground hover:bg-primary/90">
                            Browse Products
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-8 lg:grid-cols-3">
                        {/* Cart Items List */}
                        <div className="lg:col-span-2 space-y-4">
                            {items.map((item) => (
                                <div key={`${item.id}-${item.size || 'default'}`} className="flex items-center gap-4 rounded-xl border border-border bg-card/50 p-4">
                                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-muted/50">
                                        <div className="relative w-full h-full">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="font-semibold text-foreground">{item.name}</h3>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <span>{item.category}</span>
                                            {item.size && (
                                                <>
                                                    <span>•</span>
                                                    <span className="font-medium text-foreground">Size: {item.size}</span>
                                                </>
                                            )}
                                            {item.color && (
                                                <>
                                                    <span>•</span>
                                                    <span className="font-medium text-foreground">Color: {item.color}</span>
                                                </>
                                            )}
                                        </div>
                                        <p className="font-bold text-primary">${item.price.toLocaleString()}</p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center rounded-lg border border-border bg-background">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1, item.size, item.color)}
                                                className="p-2 hover:text-primary"
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus className="h-4 w-4" />
                                            </button>
                                            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1, item.size, item.color)}
                                                className="p-2 hover:text-primary"
                                            >
                                                <Plus className="h-4 w-4" />
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id, item.size, item.color)}
                                            className="rounded-lg p-2 text-destructive hover:bg-destructive/10"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}

                            <button onClick={clearCart} className="text-sm text-destructive hover:underline">
                                Clear Cart
                            </button>
                        </div>

                        {/* Order Summary */}
                        <div className="h-fit rounded-xl border border-border bg-card p-6">
                            <h2 className="mb-6 text-xl font-semibold">Order Summary</h2>

                            <div className="space-y-4 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span>${total.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Shipping Estimate</span>
                                    <span>$150.00</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Tax</span>
                                    <span>${(total * 0.08).toFixed(2)}</span>
                                </div>

                                <div className="border-t border-border pt-4">
                                    <div className="flex justify-between text-lg font-bold">
                                        <span>Total</span>
                                        <span>${(total + 150 + total * 0.08).toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                                    </div>
                                </div>
                            </div>

                            <Link href="/checkout" className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 font-bold text-primary-foreground hover:bg-primary/90">
                                Proceed to Checkout
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
