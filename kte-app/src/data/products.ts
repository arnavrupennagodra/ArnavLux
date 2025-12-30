import { Product } from "@/types/product";

export const products: Product[] = [
    // --- SUITS ---
    {
        id: "suit-1",
        name: "Midnight Velvet Tuxedo",
        price: 3200.00,
        category: "Suits",
        image: "/images/arnvlux_suit_velvet.png",
        description: "Hand-tailored Italian velvet tuxedo in midnight blue. Satin lapels and pure silk lining.",
        stock: 5,
        rating: 5.0,
        fabric: "100% Italian Velvet",
        care: "Dry clean only. Do not iron.",

    },
    {
        id: "suit-2",
        name: "Charcoal Wool Three-Piece",
        price: 2800.00,
        category: "Suits",
        image: "/images/arnvlux_suit_charcoal.png",
        description: "100% Merino wool three-piece suit. Structured shoulder and tapered trouser.",
        stock: 8,
        rating: 4.8,

    },
    {
        id: "suit-3",
        name: "Obsidian Double-Breasted",
        price: 3500.00,
        category: "Suits",
        image: "/images/arnvlux_suit_obsidian.png",
        description: "A commanding double-breasted silhouette in obsidian black. Gold button details.",
        stock: 3,
        rating: 4.9,

    },
    {
        id: "suit-4",
        name: "Ivory Dinner Jacket",
        price: 2100.00,
        category: "Suits",
        image: "/images/arnvlux_suit_ivory.png",
        description: "Classic ivory dinner jacket with shawl collar. For the most exclusive evenings.",
        stock: 6,
        rating: 5.0,

    },

    // --- SHIRTS ---
    {
        id: "shirt-1",
        name: "Noir Silk Shirt",
        price: 450.00,
        category: "Shirts",
        image: "/images/arnvlux_shirt_noir.png",
        description: "100% Mulberry silk shirt in onyx black. Mother of pearl buttons.",
        stock: 12,
        rating: 4.7,

    },
    {
        id: "shirt-2",
        name: "Egyptian Cotton Crisp White",
        price: 320.00,
        category: "Shirts",
        image: "/images/arnvlux_shirt_label.png",
        description: "The definitive white shirt. 120s two-ply Egyptian cotton.",
        stock: 20,
        rating: 4.6,

    },
    {
        id: "shirt-3",
        name: "Royal Navy Poplin",
        price: 280.00,
        category: "Shirts",
        image: "/images/arnvlux_shirt_navy.png",
        description: "Deep navy poplin shirt, tailored fit. Subtle sheen for evening wear.",
        stock: 15,
        rating: 4.5,

    },
    {
        id: "shirt-4",
        name: "Gold Thread Weave",
        price: 550.00,
        category: "Shirts",
        image: "/images/arnvlux_shirt_gold_weave.png", // Abstract texture-like
        description: "Black shirt with subtle gold metallic thread woven into the fabric.",
        stock: 4,
        rating: 5.0,

    },

    // --- T-SHIRTS (New Category) ---
    {
        id: "tshirt-1",
        name: "Mercerized Cotton Tee",
        price: 180.00,
        category: "T-Shirts",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800",
        description: "Heavyweight mercerized cotton t-shirt. Lustrous finish and perfect drape.",
        stock: 50,
        rating: 4.8,
        fabric: "100% Mercerized Cotton",
        care: "Machine wash cold. Lay flat to dry.",

    },
    {
        id: "tshirt-2",
        name: "ARNVLUX Monogram Tee",
        price: 220.00,
        category: "T-Shirts",
        image: "/images/arnvlux_tshirt_monogram.png",
        description: "Signature black tee with tonal embroidered ARNVLUX monogram on chest.",
        stock: 40,
        rating: 4.9,

    },
    {
        id: "tshirt-3",
        name: "Silk Blend Crewneck",
        price: 250.00,
        category: "T-Shirts",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800",
        description: "Cotton and silk blend for unparalleled softness. The ultimate luxury basic.",
        stock: 30,
        rating: 4.7,

    },
    {
        id: "tshirt-4",
        name: "Gold Foil Print Tee",
        price: 200.00,
        category: "T-Shirts",
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=800", // Abstract
        description: "Limited edition tee featuring abstract gold foil artwork.",
        stock: 15,
        rating: 4.6,

    },

    // --- PANTS ---
    {
        id: "pants-1",
        name: "Tailored Wool Trousers",
        price: 450.00,
        category: "Pants",
        image: "/images/arnvlux_pants_label.png",
        description: "Sharp tailored trousers with side adjusters. High-twist wool for travel.",
        stock: 12,
        rating: 4.8,

    },
    {
        id: "pants-2",
        name: "Silk Trim Tuxedo Pants",
        price: 600.00,
        category: "Pants",
        image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800", // Fashion shot
        description: "Black tuxedo trousers with satin side stripe. Essential formal wear.",
        stock: 8,
        rating: 5.0,

    },
    {
        id: "pants-3",
        name: "Pleated Linen Trousers",
        price: 380.00,
        category: "Pants",
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800",
        description: "Relaxed double-pleated linen trousers. Effortless summer elegance.",
        stock: 15,
        rating: 4.5,

    },

    // --- ACCESSORIES ---
    {
        id: "acc-1",
        name: "Platinum Cufflinks",
        price: 1200.00,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800", // Jewelry
        description: "Solid platinum cufflinks with diamond inlay. Heirloom quality.",
        stock: 3,
        rating: 5.0,
    },
    {
        id: "acc-2",
        name: "Silk Bow Tie",
        price: 150.00,
        category: "Accessories",
        image: "/images/arnvlux_acc_bowtie_1766753446304.png",
        description: "Self-tie butterfly bow tie in heavy black satin.",
        stock: 25,
        rating: 4.8,
    },
    {
        id: "acc-3",
        name: "Leather Weekender",
        price: 1800.00,
        category: "Accessories",
        image: "/images/arnvlux_bag_weekender.png", // Bag
        description: "Full-grain leather weekend bag. Hand-stitched handles.",
        stock: 4,
        rating: 4.9,
    },
    {
        id: "acc-4",
        name: "Signature Leather Tote",
        price: 1400.00,
        category: "Accessories",
        image: "/images/arnvlux_bag_tote.png",
        description: "Minimalist black leather tote with structured silhouette. Interior laptop compartment.",
        stock: 6,
        rating: 4.8,
    },


    // --- FOOTWEAR ---
    {
        id: "shoe-1",
        name: "Velvet Loafers",
        price: 850.00,
        category: "Footwear",
        image: "/images/arnvlux_shoe_velvet.png", // Shoe
        description: "Black velvet loafers with gold embroidery. The updated classic.",
        stock: 8,
        rating: 4.7,
    },
    {
        id: "shoe-2",
        name: "Patent Leather Oxfords",
        price: 950.00,
        category: "Footwear",
        image: "/images/arnvlux_shoe_oxford.png", // Shoe
        description: "High-shine patent leather oxfords for black tie events.",
        stock: 10,
        rating: 4.8,
    },
    {
        id: "shoe-3",
        name: "Chelsea Boots",
        price: 900.00,
        category: "Footwear",
        image: "/images/arnvlux_shoe_chelsea.png", // Boots
        description: "Sleek leather chelsea boots with tapered toe.",
        stock: 12,
        rating: 4.6,
    },

    // --- OUTERWEAR ---
    {
        id: "outer-1",
        name: "Cashmere Overcoat",
        price: 2400.00,
        category: "Outerwear",
        image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=800",
        description: "Italian cashmere overcoat in charcoal grey. Peak lapels and hand-stitched details.",
        stock: 5,
        rating: 5.0,

    },
    {
        id: "outer-2",
        name: "Leather Trench",
        price: 3200.00,
        category: "Outerwear",
        image: "/images/arnvlux_outerwear_trench_1766753223259.png",
        description: "Full-length black leather trench coat. Defining the Matrix silhouette for the modern era.",
        stock: 3,
        rating: 4.9,

    },
    {
        id: "outer-3",
        name: "Shearling Aviator",
        price: 1800.00,
        category: "Outerwear",
        image: "https://images.unsplash.com/photo-1520975954732-35dd22299614?q=80&w=800",
        description: "Premium shearling aviator jacket. Warm, rugged, and undeniably luxurious.",
        stock: 6,
        rating: 4.8,

    },
];
