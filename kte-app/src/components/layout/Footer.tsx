import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
    return (
        <footer className="w-full border-t border-white/10 bg-black pt-24 pb-12 text-neutral-400">
            <div className="container mx-auto grid grid-cols-1 gap-12 px-6 lg:grid-cols-4">
                <div className="space-y-6">
                    <h3 className="text-3xl font-playfair font-bold text-white tracking-tighter">
                        ARNVLUX
                    </h3>
                    <p className="text-sm font-inter font-light leading-relaxed max-w-xs">
                        Redefining luxury through the fusion of timeless elegance and futuristic design.
                        Estate 2025 Collection.
                    </p>
                    <div className="flex gap-4">
                        {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                            <Link key={i} href="#" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300">
                                <Icon className="w-4 h-4" />
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-[0.2em] mb-8">Collections</h4>
                    <ul className="space-y-4 text-sm font-light">
                        {["New Arrivals", "Best Sellers", "Ready to Wear", "Accessories", "Editorial"].map((item) => (
                            <li key={item}>
                                <Link href="#" className="hover:text-primary transition-colors">{item}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-[0.2em] mb-8">Legal</h4>
                    <ul className="space-y-4 text-sm font-light">
                        {["Privacy Policy", "Terms of Service", "Shipping & Returns", "Cookies"].map((item) => (
                            <li key={item}>
                                <Link href="#" className="hover:text-primary transition-colors">{item}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className="text-lg font-playfair font-bold text-white mb-6">Concierge</h3>
                    <ul className="space-y-4 text-sm text-neutral-400">
                        <li className="flex items-start gap-3">
                            <span className="text-primary">●</span>
                            <span>Mumbai, India<br />Global Delivery</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-primary">●</span>
                            <span>+91 90230 84863</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-primary">●</span>
                            <span>concierge@arnvlux.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-neutral-600 uppercase tracking-widest font-inter">
                <p>&copy; {new Date().getFullYear()} ARNVLUX. All rights reserved.</p>
                <p>Designed for the Bold</p>
            </div>
        </footer>
    );
}

