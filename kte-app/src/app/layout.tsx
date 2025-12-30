import type { Metadata } from "next";
import { Rajdhani, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

import { WelcomeScreen } from "@/components/layout/WelcomeScreen";
import { CommandMenu } from "@/components/ui/CommandMenu";
import { SonicBranding } from "@/components/ui/SonicBranding";

import { SimpleMagneticCursor } from "@/components/ui/SimpleMagneticCursor";
import { PageTransition } from "@/components/layout/PageTransition";
import { ConciergeInterface } from "@/components/concierge/ConciergeInterface";
import { ToastProvider } from "@/context/ToastContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { HistoryProvider } from "@/context/HistoryContext";
import { SoundProvider } from "@/context/SoundContext";

const rajdhani = Rajdhani({
  variable: "--font-playfair", // Hijacking the variable for instant propagation
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ARNVLUX | Luxury Fashion Redefined",
  description: "Experience the pinnacle of luxury fashion. Exclusive collections, timeless design, and futuristic elegance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${rajdhani.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        <CartProvider>
          <ToastProvider>
            <WishlistProvider>
              <HistoryProvider>
                <SoundProvider>
                  <WelcomeScreen />
                  <CommandMenu />
                  <SonicBranding />

                  <SimpleMagneticCursor />
                  <ConciergeInterface />
                  <PageTransition>
                    {children}
                  </PageTransition>
                  <WhatsAppButton />
                </SoundProvider>
              </HistoryProvider>
            </WishlistProvider>
          </ToastProvider>
        </CartProvider>
      </body>
    </html>
  );
}
