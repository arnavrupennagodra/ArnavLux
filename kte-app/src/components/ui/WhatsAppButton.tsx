"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

interface WhatsAppButtonProps {
    phoneNumber?: string;
    message?: string;
}

export function WhatsAppButton({
    phoneNumber = "919023084863",
    message = "Hello Arnav, I am interested in ARNVLUX Luxury Fashion."
}: WhatsAppButtonProps) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 1000);
        return () => clearTimeout(timer);
    }, []);

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: isVisible ? 1 : 0, opacity: isVisible ? 1 : 0 }}
            className="fixed bottom-8 right-8 z-50"
        >
            <Link
                href={whatsappUrl}
                target="_blank"
                className="relative flex items-center justify-center w-16 h-16 bg-[#25D366] rounded-full shadow-lg hover:shadow-green-500/50 transition-shadow group"
            >
                {/* Pulse Effect */}
                <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />

                <MessageCircle className="w-8 h-8 text-white fill-current" />

                {/* Tooltip */}
                <span className="absolute right-full mr-4 bg-white text-black px-3 py-1 rounded text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    Chat with Support
                </span>
            </Link>
        </motion.div>
    );
}
