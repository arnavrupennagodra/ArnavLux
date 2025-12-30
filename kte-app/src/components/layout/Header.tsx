"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Search, ShoppingCart, User, Menu, X, Heart, RefreshCcw } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { SearchOverlay } from "@/components/ui/SearchOverlay";
import { useSound } from "@/context/SoundContext";

export function Header() {
    const { itemCount } = useCart();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const { playSound } = useSound();

    const navItems = [
        { name: "Home", href: "/" },
        { name: "Collections", href: "/products" },
        { name: "New Arrivals", href: "/products?sort=new" },
        { name: "Best Sellers", href: "/products?sort=best" },
        { name: "Gallery", href: "/gallery" },
        { name: "About", href: "/about" },
        { name: "Concierge", href: "/contact" },
    ];

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <motion.header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-black/90 backdrop-blur-xl border-b border-white/5 py-4" : "bg-gradient-to-b from-black/80 to-transparent py-6"
                    }`}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                <div className="container mx-auto px-6 flex items-center justify-between">
                    {/* Brand */}
                    <Link href="/" className="z-50">
                        <span className="text-3xl font-playfair font-bold tracking-tighter text-white">
                            ARNVLUX
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        <button
                            onClick={() => window.dispatchEvent(new CustomEvent('open-command-menu'))}
                            className="text-sm font-medium hover:text-primary transition-colors uppercase tracking-widest flex items-center gap-2 text-neutral-400 hover:text-white"
                        >
                            <Search className="w-4 h-4" />
                            <span className="hidden lg:inline">Search</span>
                        </button>

                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                onMouseEnter={() => playSound("hover")}
                                className="text-sm font-inter text-neutral-200 hover:text-white transition-colors tracking-widest uppercase text-[11px] drop-shadow-md"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-6 z-50">

                        <button
                            onClick={() => window.dispatchEvent(new CustomEvent('replay-intro'))}
                            className="hidden md:block text-white hover:text-primary transition-colors"
                            title="Replay Entrance"
                        >
                            <RefreshCcw className="h-5 w-5" />
                        </button>

                        <Link href="/wishlist" className="hidden md:block text-white hover:text-primary transition-colors">
                            <Heart className="h-5 w-5" />
                        </Link>

                        <Link href="/login" className="hidden md:block text-white hover:text-primary transition-colors">
                            <User className="h-5 w-5" />
                        </Link>

                        <Link href="/cart" className="relative text-white hover:text-primary transition-colors">
                            <ShoppingCart className="h-5 w-5" />
                            {itemCount > 0 && (
                                <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-black">
                                    {itemCount}
                                </span>
                            )}
                        </Link>

                        <button
                            className="md:hidden text-white"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 bg-black/95 backdrop-blur-3xl pt-24 px-6 md:hidden"
                    >
                        <nav className="flex flex-col gap-6">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="text-3xl font-playfair text-white hover:text-primary transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <div className="h-px bg-white/10 my-2" />
                            <Link
                                href="/wishlist"
                                className="text-xl font-playfair text-neutral-400 hover:text-white transition-colors flex items-center gap-3"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <Heart className="w-5 h-5" />
                                Wishlist
                            </Link>
                            <Link
                                href="/login"
                                className="text-xl font-playfair text-neutral-400 hover:text-white transition-colors flex items-center gap-3"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <User className="w-5 h-5" />
                                Login
                            </Link>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>

            <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        </>
    );
}

