import { HolographicGrid } from "@/components/products/HolographicGrid";
import { Header } from "@/components/layout/Header";

export default function VaultPage() {
    return (
        <div className="bg-black min-h-screen relative overflow-hidden">
            <Header />
            <div className="fixed inset-0 z-0">
                {/* Cyber Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:6rem_6rem] opacity-20" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_90%)]" />
            </div>

            <main className="relative z-10 pt-20 h-screen">
                <HolographicGrid />
            </main>
        </div>
    );
}
