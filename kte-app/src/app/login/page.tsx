"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const form = e.target as HTMLFormElement;
        const email = (form.elements.namedItem("email") as HTMLInputElement).value;
        const password = (form.elements.namedItem("password") as HTMLInputElement).value;

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            if (res.ok) {
                alert("Login successful! Redirecting...");
                router.refresh(); // Update auth state in components
                router.push("/");
            } else {
                const data = await res.json();
                alert(data.error || "Login failed");
            }
        } catch (error) {
            console.error("Login error:", error);
            alert("Something went wrong");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black text-white flex flex-col md:flex-row">
            {/* Left Side - Visual */}
            <div className="hidden md:flex flex-1 relative bg-neutral-900 items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/login-bg.jpg')] bg-cover bg-center opacity-40 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/20 to-black/80" />

                <div className="relative z-10 p-12 max-w-lg text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl md:text-5xl font-playfair font-bold mb-6"
                    >
                        Welcome Back to Luxury
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-neutral-400 text-lg leading-relaxed"
                    >
                        Log in to access your curated wishlist, order history, and exclusive member benefits.
                    </motion.p>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 flex items-center justify-center p-6 md:p-12 lg:p-24 relative">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center md:text-left">
                        <h1 className="text-3xl font-playfair font-bold">Sign In</h1>
                        <p className="text-neutral-500 mt-2">
                            New to ARNVLUX?{" "}
                            <Link href="/signup" className="text-primary hover:text-white transition-colors">
                                Create an account
                            </Link>
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="email" className="block text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2">
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    className="w-full bg-neutral-900/50 border border-white/10 focus:border-primary/50 rounded-none px-4 py-3 text-white placeholder:text-neutral-700 focus:outline-none transition-colors"
                                    placeholder="name@example.com"
                                />
                            </div>
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label htmlFor="password" className="block text-xs font-bold uppercase tracking-widest text-neutral-500">
                                        Password
                                    </label>
                                    <Link href="/forgot-password" className="text-xs text-neutral-500 hover:text-primary transition-colors">
                                        Forgot password?
                                    </Link>
                                </div>
                                <input
                                    id="password"
                                    type="password"
                                    required
                                    className="w-full bg-neutral-900/50 border border-white/10 focus:border-primary/50 rounded-none px-4 py-3 text-white placeholder:text-neutral-700 focus:outline-none transition-colors"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 hover:bg-primary transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
                        >
                            {isLoading ? "Signing In..." : "Sign In"}
                            {!isLoading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                        </button>
                    </form>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-white/10" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-black px-2 text-neutral-500">Or continue with</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button className="border border-white/10 py-3 hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
                            {/* Google Icon Placeholder */}
                            <span className="text-sm font-medium">Google</span>
                        </button>
                        <button className="border border-white/10 py-3 hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
                            {/* Apple Icon Placeholder */}
                            <span className="text-sm font-medium">Apple</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
