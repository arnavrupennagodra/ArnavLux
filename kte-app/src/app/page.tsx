import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import ProductShowcase from "@/components/home/ProductShowcase";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { products } from "@/data/products";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground selection:bg-primary selection:text-black">
      <Header />
      <main className="flex-1">
        <Hero />
        <FeaturedProducts products={products} />
        <ProductShowcase />
        <WhyChooseUs />
      </main>
      <Footer />
    </div>
  );
}
