export type Category = "Suits" | "Shirts" | "T-Shirts" | "Outerwear" | "Pants" | "Footwear" | "Accessories";

export interface Product {
    id: string;
    name: string;
    price: number;
    category: Category;
    image: string;
    description: string;
    stock: number;
    rating: number;
    colorImages?: Record<string, string>;
    fabric?: string;
    care?: string;
}
