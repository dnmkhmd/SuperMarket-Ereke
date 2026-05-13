"use client"

import { Button } from "@/components/ui/button";
import { categories } from "@/lib/data";
import { cn } from "@/lib/utils";

export function CategoryNav() {
    const scrollToCategory = (id: string) => {
        if (id === "all") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        const element = document.getElementById(id);
        if (element) {
            const headerOffset = 140; // Adjust based on header + nav height
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };

    return (
        <div className="w-full border-b sticky top-16 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4 shadow-sm h-16 flex items-center">
            <div className="container mx-auto px-4 md:px-6 overflow-x-auto no-scrollbar scroll-smooth">
                <div className="flex gap-2 min-w-max">
                    {categories.map((category) => (
                        <Button
                            key={category.id}
                            variant="outline"
                            size="sm"
                            className="rounded-xl transition-all hover:bg-primary hover:text-primary-foreground hover:border-primary active:scale-95 px-4 font-medium"
                            onClick={() => scrollToCategory(category.id)}
                        >
                            {category.name}
                        </Button>
                    ))}
                </div>
            </div>
        </div>
    )
}
