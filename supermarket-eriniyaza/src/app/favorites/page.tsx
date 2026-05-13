"use client"

import React from "react"
import { useFavorites } from "@/context/FavoritesContext"
import { products } from "@/lib/data"
import { ProductCard } from "@/components/product/ProductCard"
import { Heart, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function FavoritesPage() {
    const { favorites } = useFavorites()
    
    const favoritedProducts = products.filter(p => favorites.includes(p.id))

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex items-center gap-4 mb-8">
                <Button variant="ghost" size="icon" asChild className="rounded-full">
                    <Link href="/">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                </Button>
                <h1 className="text-3xl font-black tracking-tight">Избранное</h1>
                {favoritedProducts.length > 0 && (
                    <span className="bg-muted px-3 py-1 rounded-full text-sm font-bold text-muted-foreground">
                        {favoritedProducts.length}
                    </span>
                )}
            </div>

            {favoritedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {favoritedProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="relative">
                        <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full" />
                        <div className="relative bg-card border w-24 h-24 rounded-3xl flex items-center justify-center shadow-xl">
                            <Heart className="h-12 w-12 text-muted-foreground/30" />
                        </div>
                    </div>
                    <div className="max-w-xs space-y-2">
                        <h2 className="text-2xl font-bold">Пусто</h2>
                        <p className="text-muted-foreground font-medium">
                            Вы ещё не добавили товары в избранное. Самое время это исправить!
                        </p>
                    </div>
                    <Button asChild className="rounded-2xl h-12 px-8 font-bold shadow-lg shadow-primary/20">
                        <Link href="/">
                            Перейти в каталог
                        </Link>
                    </Button>
                </div>
            )}
        </div>
    )
}
