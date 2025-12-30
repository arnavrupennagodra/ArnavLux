"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-black text-white font-sans">
            <Header />
            <main className="container mx-auto px-6 py-32">
                <div className="flex flex-col lg:flex-row gap-20">
                    {/* Left: Info */}
                    <div className="flex-1">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-6xl font-playfair font-medium mb-8"
                        >
                            Client <span className="text-primary italic">Concierge</span>
                        </motion.h1>
                        <p className="text-neutral-400 font-light text-lg mb-12 max-w-md leading-relaxed">
                            Our dedicated team is at your disposal to assist with styling advice, order inquiries, and bespoke requests.
                        </p>

                        <div className="space-y-12">
                            {[
                                { icon: MapPin, title: "Headquarters", content: "Mumbai, India | Global Operations" },
                                { icon: Phone, title: "Direct Line", content: "+91 90230 84863" },
                                { icon: Mail, title: "Inquiries", content: "concierge@arnvlux.com" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-6">
                                    <div className="p-4 border border-white/10 rounded-full text-white">
                                        <item.icon className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-playfair text-xl mb-1">{item.title}</h3>
                                        <p className="text-neutral-500 font-light">{item.content}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex-1 bg-neutral-900/50 p-10 border border-white/5 backdrop-blur-sm"
                    >
                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-neutral-500">First Name</label>
                                    <input type="text" className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:border-primary outline-none transition-colors" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-neutral-500">Last Name</label>
                                    <input type="text" className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:border-primary outline-none transition-colors" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-neutral-500">Email</label>
                                <input type="email" className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:border-primary outline-none transition-colors" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-neutral-500">Message</label>
                                <textarea rows={4} className="w-full bg-transparent border-b border-white/20 py-2 text-white focus:border-primary outline-none transition-colors resize-none" />
                            </div>

                            <button type="submit" className="w-full py-4 bg-white text-black font-bold uppercase tracking-[0.2em] text-sm hover:bg-primary hover:text-white transition-colors duration-500">
                                Send Inquiry
                            </button>
                        </form>
                    </motion.div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
