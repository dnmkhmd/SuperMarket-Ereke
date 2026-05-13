"use client"

import React, { useState, useMemo } from "react"
import { Header } from "@/components/layout/Header"
import { Hero } from "@/components/home/Hero"
import { CategoryNav } from "@/components/home/CategoryNav"
import { ProductCard } from "@/components/product/ProductCard"
import { Footer } from "@/components/layout/Footer"
import { categories, products } from "@/lib/data"
import { FilterBar, Filters } from "@/components/home/FilterBar"
import { Inbox } from "lucide-react"

export default function Home() {
    const [filters, setFilters] = useState<Filters>({
        sort: "default",
        priceRange: [0, 10000],
        onlySale: false,
    })

    const maxPrice = useMemo(() => Math.max(...products.map(p => p.pricePerKg || p.price)), [])

    const filteredProducts = useMemo(() => {
        let result = [...products]

        // Only Sale
        if (filters.onlySale) {
            result = result.filter(p => !!p.oldPrice || p.badge === 'sale')
        }

        // Price Range
        result = result.filter(p => {
            const price = p.pricePerKg || p.price
            return price >= filters.priceRange[0] && price <= filters.priceRange[1]
        })

        // Sorting
        switch (filters.sort) {
            case "price-asc":
                result.sort((a, b) => (a.pricePerKg || a.price) - (b.pricePerKg || b.price))
                break
            case "price-desc":
                result.sort((a, b) => (b.pricePerKg || b.price) - (a.pricePerKg || a.price))
                break
            case "newest":
                result = result.filter(p => p.badge === 'new').concat(result.filter(p => p.badge !== 'new'))
                break
            case "popular":
                result = result.filter(p => p.badge === 'popular').concat(result.filter(p => p.badge !== 'popular'))
                break
        }

        return result
    }, [filters])

    const productsByCategory = (categoryId: string) => {
        return filteredProducts.filter((product) => product.category === categoryId)
    }

    const hasAnyResults = filteredProducts.length > 0

    return (
        <>
            <Hero />
            <CategoryNav />
            
            <div className="container mx-auto px-4 py-8">
                <FilterBar 
                    maxPrice={maxPrice} 
                    onFilterChange={setFilters} 
                />

                {hasAnyResults ? (
                    <div className="space-y-16">
                        {categories.filter(c => c.id !== 'all').map((category) => {
                            const categoryProducts = productsByCategory(category.id)
                            if (categoryProducts.length === 0) return null

                            return (
                                <section 
                                    key={category.id} 
                                    id={category.id} 
                                    className="scroll-mt-40 animate-in fade-in slide-in-from-bottom-4 duration-700"
                                >
                                    <div className="flex items-center justify-between mb-8 border-b border-border/40 pb-4 sticky top-32 bg-background/80 backdrop-blur-md z-30 pt-2">
                                        <h2 className="text-3xl font-black tracking-tight text-foreground flex items-center gap-3">
                                            <span className="w-2 h-8 bg-primary rounded-full"></span>
                                            {category.name}
                                            <span className="text-sm font-medium text-muted-foreground ml-2">({categoryProducts.length})</span>
                                        </h2>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                                        {categoryProducts.map((product) => (
                                            <ProductCard key={product.id} product={product} />
                                        ))}
                                    </div>
                                </section>
                            )
                        })}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-24 text-center space-y-6 animate-in fade-in zoom-in duration-500">
                        <div className="bg-muted p-8 rounded-[40px] text-muted-foreground/30 ring-4 ring-muted/50 shadow-inner">
                            <Inbox className="h-20 w-20" strokeWidth={1} />
                        </div>
                        <div className="max-w-md space-y-2 px-4">
                            <h2 className="text-3xl font-black tracking-tight">Ничего не найдено</h2>
                            <p className="text-muted-foreground font-medium">
                                К сожалению, по вашим параметрам фильтрации товаров не нашлось. Попробуйте сбросить фильтры или изменить диапазон цен.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}
