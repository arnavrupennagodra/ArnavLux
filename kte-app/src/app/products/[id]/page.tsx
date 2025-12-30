import { products } from "@/data/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Star } from "lucide-react";
import Link from "next/link";
import { AddToCartButton } from "@/components/products/AddToCartButton";
import ProductDetails from "@/components/products/ProductDetails";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";


interface PageProps {
    params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
    return products.map((product) => ({
        id: product.id,
    }));
}

export default async function ProductPage({ params }: PageProps) {
    const { id } = await params;
    const product = products.find((p) => p.id === id);

    if (!product) {
        notFound();
    }

    return (
        <div className="flex min-h-screen flex-col bg-black text-white selection:bg-primary selection:text-black">
            <Header />
            <main className="flex-1">
                <ProductDetails product={product} />
            </main>
            <Footer />
        </div>
    );
}
