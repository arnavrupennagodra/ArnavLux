"use client";

import { Category } from "@/types/product";
import { cn } from "@/lib/utils";

interface FilterSidebarProps {
    categories: Category[];
    selectedCategory: Category | "All";
    onSelectCategory: (category: Category | "All") => void;
}

export function FilterSidebar({ categories, selectedCategory, onSelectCategory }: FilterSidebarProps) {
    return (
        <aside className="w-full space-y-8 rounded-xl border border-border/50 bg-card/30 p-6 lg:w-64 lg:shrink-0 sticky top-24 h-fit">
            <div>
                <h3 className="mb-4 text-lg font-semibold text-foreground">Categories</h3>
                <div className="flex flex-col space-y-2">
                    <button
                        onClick={() => onSelectCategory("All")}
                        className={cn(
                            "w-full rounded-md px-3 py-2 text-left text-sm font-medium transition-colors hover:bg-muted/50",
                            selectedCategory === "All"
                                ? "bg-primary/15 text-primary"
                                : "text-muted-foreground"
                        )}
                    >
                        All Products
                    </button>
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => onSelectCategory(category)}
                            className={cn(
                                "w-full rounded-md px-3 py-2 text-left text-sm font-medium transition-colors hover:bg-muted/50",
                                selectedCategory === category
                                    ? "bg-primary/15 text-primary"
                                    : "text-muted-foreground"
                            )}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="mb-4 text-lg font-semibold text-foreground">Price Range</h3>
                <div className="px-1">
                    <input type="range" className="w-full accent-primary" min="0" max="5000" />
                    <div className="flex justify-between text-xs text-muted-foreground mt-2">
                        <span>$0</span>
                        <span>$5000+</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
