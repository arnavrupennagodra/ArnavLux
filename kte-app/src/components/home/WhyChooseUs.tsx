"use client";

import { ShieldCheck, Globe, Star, Gem } from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        name: "Master Craftsmanship",
        description: "Each piece is hand-finished by master tailors, ensuring a fit and finish that rivals bespoke.",
        icon: Star,
    },
    {
        name: "Global Priority",
        description: "Complimentary expedited shipping to over 25 countries with secure, insured delivery.",
        icon: Globe,
    },
    {
        name: "Private Concierge",
        description: "Direct access to our style consultants for sizing advice and personal shopping requests.",
        icon: ShieldCheck,
    },
    {
        name: "Authenticity Guaranteed",
        description: "Every item ships with a verifiable digital certificate of authenticity and provenance.",
        icon: Gem,
    },
];

export function WhyChooseUs() {
    return (
        <section className="relative w-full py-32 bg-black/90 overflow-hidden">
            {/* Gradient Orb Background */}
            <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container relative z-10 mx-auto px-4">
                <div className="mx-auto max-w-2xl text-center mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-playfair font-medium text-white mb-6 uppercase tracking-wider"
                    >
                        The ARNVLUX Standard
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-neutral-400 font-light leading-relaxed"
                    >
                        We are not just purveyors of fashion; we are custodians of a lifestyle defined by excellence.
                    </motion.p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={feature.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative flex flex-col items-center text-center p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 hover:border-accent/50 hover:shadow-[0_0_30px_-5px_var(--color-accent)] transition-all duration-500 ease-out-expo"
                        >
                            <div className="mb-6 p-4 rounded-full bg-white/5 border border-white/10 text-gray-300 group-hover:scale-110 group-hover:border-accent group-hover:text-accent group-hover:bg-accent/10 transition-all duration-500">
                                <feature.icon className="h-8 w-8" />
                            </div>
                            <h3 className="mb-4 text-xl font-playfair text-white tracking-wide group-hover:text-primary transition-colors duration-300">{feature.name}</h3>
                            <p className="text-sm leading-relaxed text-neutral-400 font-light group-hover:text-neutral-300 transition-colors duration-300">{feature.description}</p>

                            {/* Hover Glint */}
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
