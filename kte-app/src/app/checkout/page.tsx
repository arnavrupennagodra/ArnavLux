"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Loader2, CreditCard, Lock } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
    const { items, total, clearCart } = useCart();
    const router = useRouter();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState("cod");

    // Dummy form state
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        address: "",
        city: "",
        zip: "",
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000));

        setIsProcessing(false);
        setIsSuccess(true);
        clearCart();

        // Redirect after a few seconds
        setTimeout(() => {
            router.push("/");
        }, 5000);
    };

    if (items.length === 0 && !isSuccess) {
        return (
            <div className="flex min-h-screen flex-col bg-black text-white selection:bg-primary selection:text-black">
                <Header />
                <main className="container mx-auto flex-1 flex flex-col items-center justify-center px-4 py-20 text-center">
                    <h1 className="text-3xl font-playfair font-medium mb-4">No Assets Pending</h1>
                    <Link href="/products" className="text-xs uppercase tracking-[0.2em] hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1">
                        Return to Catalog
                    </Link>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col bg-black text-white selection:bg-primary selection:text-black">
            <Header />

            <main className="container mx-auto flex-1 px-4 py-32">
                <AnimatePresence>
                    {isSuccess ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center py-20 text-center max-w-lg mx-auto border border-white/10 p-12 bg-white/5 backdrop-blur-md"
                        >
                            <div className="w-20 h-20 border border-primary rounded-full flex items-center justify-center mb-8 relative">
                                <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
                                <CheckCircle className="w-8 h-8 text-primary" />
                            </div>
                            <h1 className="text-4xl font-playfair font-bold mb-4 uppercase tracking-widest text-white">Asset Secured</h1>
                            <p className="text-neutral-400 font-mono text-xs mb-12 uppercase tracking-wider">
                                Transaction ID: {Math.random().toString(36).substring(7).toUpperCase()} <br />
                                Protocol Complete. Dispatch Initiated.
                            </p>
                            <Link
                                href="/"
                                className="px-8 py-4 border border-white/20 text-white text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                            >
                                Terminate Session
                            </Link>
                        </motion.div>
                    ) : (
                        <div className="grid gap-8 lg:grid-cols-12 max-w-7xl mx-auto">
                            {/* Left Column: Form */}
                            <div className="lg:col-span-8 bg-neutral-900/30 border border-white/10 p-8 md:p-12 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-20">
                                    <Lock className="w-24 h-24" />
                                </div>

                                <h1 className="text-2xl font-playfair font-bold mb-12 uppercase tracking-widest flex items-center gap-4">
                                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                                    Acquisition Terminal
                                </h1>

                                <form onSubmit={handlePlaceOrder} className="space-y-12">
                                    {/* Shipping Details */}
                                    <section className="space-y-6">
                                        <h2 className="text-xs font-bold uppercase tracking-widest text-primary border-b border-white/10 pb-4">01 // Identity & Logistics</h2>
                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <input required name="firstName" onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 p-4 focus:border-primary outline-none placeholder:text-neutral-600 font-mono text-sm" placeholder="FIRST NAME" />
                                            </div>
                                            <div className="space-y-2">
                                                <input required name="lastName" onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 p-4 focus:border-primary outline-none placeholder:text-neutral-600 font-mono text-sm" placeholder="LAST NAME" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <input required name="email" type="email" onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 p-4 focus:border-primary outline-none placeholder:text-neutral-600 font-mono text-sm" placeholder="EMAIL COORDINATES" />
                                        </div>
                                        <div className="space-y-2">
                                            <input required name="address" onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 p-4 focus:border-primary outline-none placeholder:text-neutral-600 font-mono text-sm" placeholder="DELIVERY VECTOR" />
                                        </div>
                                        <div className="grid grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <input required name="city" onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 p-4 focus:border-primary outline-none placeholder:text-neutral-600 font-mono text-sm" placeholder="CITY / SECTOR" />
                                            </div>
                                            <div className="space-y-2">
                                                <input required name="zip" onChange={handleInputChange} className="w-full bg-white/5 border border-white/10 p-4 focus:border-primary outline-none placeholder:text-neutral-600 font-mono text-sm" placeholder="POST CODE" />
                                            </div>
                                        </div>
                                    </section>

                                    {/* Payment Method */}
                                    <section className="space-y-6">
                                        <h2 className="text-xs font-bold uppercase tracking-widest text-primary border-b border-white/10 pb-4">02 // Transaction Protocol</h2>

                                        <div className="space-y-4">
                                            <div
                                                onClick={() => setPaymentMethod("cod")}
                                                className={`p-6 border cursor-pointer transition-all duration-300 flex items-center gap-4 ${paymentMethod === "cod"
                                                    ? "border-primary bg-primary/5"
                                                    : "border-white/10 hover:border-white/30"
                                                    }`}
                                            >
                                                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === "cod" ? "border-primary" : "border-neutral-500"}`}>
                                                    {paymentMethod === "cod" && <div className="w-2 h-2 rounded-full bg-primary" />}
                                                </div>
                                                <span className="text-sm font-bold uppercase tracking-wider">Payment on Delivery</span>
                                            </div>

                                            <div
                                                onClick={() => setPaymentMethod("upi")}
                                                className={`p-6 border cursor-pointer transition-all duration-300 flex items-center gap-4 ${paymentMethod === "upi"
                                                    ? "border-primary bg-primary/5"
                                                    : "border-white/10 hover:border-white/30"
                                                    }`}
                                            >
                                                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === "upi" ? "border-primary" : "border-neutral-500"}`}>
                                                    {paymentMethod === "upi" && <div className="w-2 h-2 rounded-full bg-primary" />}
                                                </div>
                                                <span className="text-sm font-bold uppercase tracking-wider">Unified Payments Interface (UPI)</span>
                                            </div>

                                            {paymentMethod === "upi" && (
                                                <div className="p-6 bg-black border border-white/10">
                                                    <div className="flex flex-col gap-4">
                                                        <div className="flex items-center justify-center p-8 bg-white/5 rounded-none border border-white/5">
                                                            <div className="text-center">
                                                                <p className="text-xs uppercase tracking-widest text-neutral-400 mb-2">Scan for Linkage</p>
                                                                <div className="w-32 h-32 bg-white mx-auto mb-2 p-1" />
                                                                <p className="text-xs font-mono text-primary">arnvlux@bank</p>
                                                            </div>
                                                        </div>
                                                        <div className="relative">
                                                            <input
                                                                type="text"
                                                                placeholder="INPUT UPI ID"
                                                                className="w-full bg-transparent border-b border-white/20 py-3 focus:border-primary outline-none placeholder:text-neutral-700 text-sm font-mono"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </section>

                                    <button
                                        type="submit"
                                        disabled={isProcessing}
                                        className="w-full py-6 bg-white text-black font-bold uppercase tracking-[0.2em] text-sm hover:bg-primary hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-transparent hover:border-white"
                                    >
                                        {isProcessing ? "PROCESSING TRANSACTION..." : `AUTHORIZE $${(total + 150 + (total * 0.08)).toLocaleString(undefined, { maximumFractionDigits: 2 })}`}
                                    </button>
                                </form>
                            </div>

                            {/* Right Column: Order Summary */}
                            <div className="lg:col-span-4">
                                <div className="bg-neutral-900/50 p-8 sticky top-32 border border-white/10 backdrop-blur-md">
                                    <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-8 flex justify-between">
                                        <span>Manifest</span>
                                        <span>{items.length} Units</span>
                                    </h2>
                                    <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                        {items.map((item) => (
                                            <div key={item.id} className="flex gap-4 items-start group">
                                                <div className="w-16 h-20 bg-neutral-800 relative shrink-0 overflow-hidden border border-white/10 group-hover:border-primary/50 transition-colors">
                                                    <Image
                                                        src={item.image}
                                                        alt={item.name}
                                                        fill
                                                        className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-bold text-xs uppercase tracking-wider mb-1 text-white">{item.name}</h4>
                                                    <div className="flex justify-between text-[10px] text-neutral-400 font-mono uppercase">
                                                        <span>QTY {item.quantity}</span>
                                                        <span>${(item.price * item.quantity).toLocaleString()}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="border-t border-white/10 pt-6 space-y-3">
                                        <div className="flex justify-between text-xs font-mono text-neutral-400 uppercase">
                                            <span>Subtotal</span>
                                            <span className="text-white">${total.toLocaleString()}</span>
                                        </div>
                                        <div className="flex justify-between text-xs font-mono text-neutral-400 uppercase">
                                            <span>Global Logistics</span>
                                            <span className="text-white">$150.00</span>
                                        </div>
                                        <div className="flex justify-between text-xs font-mono text-neutral-400 uppercase">
                                            <span>Import Duties</span>
                                            <span className="text-white">${(total * 0.08).toFixed(2)}</span>
                                        </div>
                                    </div>

                                    <div className="border-t border-white/10 pt-6 mt-6">
                                        <div className="flex justify-between text-lg font-playfair font-bold">
                                            <span>TOTAL</span>
                                            <span className="text-primary">${(total + 150 + (total * 0.08)).toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </AnimatePresence>
            </main>

            <Footer />
        </div>
    );
}
