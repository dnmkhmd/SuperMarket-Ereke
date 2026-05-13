"use client"

import React, { useMemo, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { products, categories } from "@/lib/data"
import { ProductCard } from "@/components/product/ProductCard"
import { Heart, ArrowLeft, ShoppingCart, Share2, ChevronRight, Plus } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { useCart } from "@/context/CartContext"
import { useFavorites } from "@/context/FavoritesContext"
import { WeightItemModal } from "@/components/product/WeightItemModal"

export default function ProductDetailPage() {
    const { id } = useParams()
    const router = useRouter()
    const { addToCart } = useCart()
    const { favorites, toggleFavorite } = useFavorites()
    const [isWeightModalOpen, setIsWeightModalOpen] = useState(false)

    const product = useMemo(() => products.find(p => p.id === id), [id])
    const favorited = useMemo(() => product && favorites.includes(product.id), [product, favorites])

    const category = useMemo(() => 
        product ? categories.find(c => c.id === product.category) : null, 
    [product])

    const relatedProducts = useMemo(() => 
        product ? products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4) : [],
    [product])

    if (!product) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center p-4 min-h-[60vh]">
                <h1 className="text-2xl font-bold mb-4 text-foreground">Товар не найден</h1>
                <Button onClick={() => router.push("/")} className="rounded-xl">
                    Вернуться в каталог
                </Button>
            </div>
        )
    }

    const handleAddToCart = () => {
        if (product.isByWeight) {
            setIsWeightModalOpen(true)
        } else {
            addToCart(product)
        }
    }

    const badgeLabels = {
        sale: { text: "Акция", color: "bg-red-500" },
        new: { text: "Новинка", color: "bg-blue-500" },
        popular: { text: "Хит", color: "bg-amber-500" }
    }

    const getSafeSrc = (src: string) => {
        if (!src || src.startsWith('http')) {
            return '/images/products/placeholder.jpg';
        }
        return src;
    };

    return (
        <div className="min-h-screen bg-muted/30 dark:bg-card/30 transition-colors pb-20">
            {/* Breadcrumbs */}
            <nav className="container mx-auto px-4 py-6 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground/60 overflow-x-auto no-scrollbar">
                <Link href="/" className="hover:text-primary transition-colors shrink-0">Каталог</Link>
                <ChevronRight className="h-3 w-3 shrink-0" />
                <Link href={`/#${product.category}`} className="hover:text-primary transition-colors shrink-0">
                    {categories.find(c => c.id === product.category)?.name}
                </Link>
                <ChevronRight className="h-3 w-3 shrink-0" />
                <span className="text-foreground truncate">{product.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
                {/* Image Section */}
                <div className="relative group">
                    <div className="relative aspect-square rounded-3xl overflow-hidden border bg-muted/20 shadow-xl dark:border-border/40 transition-all">
                        <Image
                            src={getSafeSrc(product.image)}
                            alt={product.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            priority
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            onError={(e) => {
                                e.currentTarget.src = '/images/products/placeholder.jpg'
                            }}
                        />
                        
                        {/* Badger */}
                        {product.badge && badgeLabels[product.badge] && (
                            <div className={cn("absolute top-4 left-4 text-white text-xs font-black uppercase px-3 py-1.5 rounded-xl shadow-lg z-10", badgeLabels[product.badge].color)}>
                                {badgeLabels[product.badge].text}
                            </div>
                        )}

                        {/* Favorites & Share Toggles */}
                        <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
                            <button
                                onClick={() => toggleFavorite(product.id)}
                                className="p-3 rounded-2xl bg-background/80 backdrop-blur-md border shadow-lg transition-all hover:scale-110 hover:bg-background active:scale-95"
                            >
                                <Heart className={cn("h-6 w-6 transition-colors", favorited ? "fill-red-500 text-red-500" : "text-muted-foreground")} />
                            </button>
                            <button className="p-3 rounded-2xl bg-background/80 backdrop-blur-md border shadow-lg transition-all hover:scale-110 hover:bg-background active:scale-95">
                                <Share2 className="h-6 w-6 text-muted-foreground" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content Section */}
                <div className="flex flex-col h-full py-2">
                    <div className="space-y-4 mb-2">
                        <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                            {product.name}
                        </h1>
                        <div className="flex items-center gap-2">
                            <span className="bg-muted px-3 py-1 rounded-full text-xs font-bold text-muted-foreground">
                                {product.isByWeight ? "Цена за кг" : product.weight}
                            </span>
                            <span className={cn(
                                "px-3 py-1 rounded-full text-xs font-bold",
                                product.isByWeight ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                            )}>
                                {category?.name}
                            </span>
                        </div>
                    </div>

                    <div className="py-8 border-y my-8 space-y-2">
                        <div className="flex items-baseline gap-3">
                            <span className="text-4xl md:text-5xl font-black text-primary">
                                {product.isByWeight ? `${product.pricePerKg} ₸` : `${product.price} ₸`}
                            </span>
                            {product.isByWeight && <span className="text-xl font-bold text-muted-foreground">/ кг</span>}
                            {product.oldPrice && (
                                <span className="text-xl text-muted-foreground/50 line-through font-bold">
                                    {product.oldPrice} ₸
                                </span>
                            )}
                        </div>
                        {product.oldPrice && (
                            <p className="text-sm font-bold text-red-500">
                                Вы экономите {product.oldPrice - (product.isByWeight ? product.pricePerKg! : product.price)} ₸
                            </p>
                        )}
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground mb-3">Описание</h3>
                            <p className="text-muted-foreground leading-relaxed font-medium">
                                {product.description || "Прекрасный выбор для вашего повседневного рациона. Свежий и качественный продукт, отобранный вручную нашими специалистами."}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                            <Button 
                                onClick={handleAddToCart}
                                className="rounded-2xl h-14 text-lg font-black shadow-xl shadow-primary/30 flex items-center justify-center gap-3 transition-transform hover:scale-[1.02] active:scale-95"
                            >
                                {product.isByWeight ? <Plus className="h-6 w-6" /> : <ShoppingCart className="h-6 w-6" />}
                                <span>В корзину</span>
                            </Button>
                            <Button
                                variant="outline"
                                className="rounded-2xl h-14 text-sm font-bold border-2 transition-transform hover:scale-[1.02] active:scale-95 px-4"
                                onClick={() => router.back()}
                            >
                                <ArrowLeft className="h-5 w-5 mr-2" />
                                <span>Назад к покупкам</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <section className="mt-20 py-10 border-t">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl md:text-3xl font-black tracking-tight">Похожие товары</h2>
                        <Link href="/" className="text-sm font-black text-primary hover:underline">Смотреть все</Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {relatedProducts.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </section>
            )}

            {/* Weight Modal */}
            {product.isByWeight && (
                <WeightItemModal
                    product={product}
                    isOpen={isWeightModalOpen}
                    onClose={() => setIsWeightModalOpen(false)}
                    onAdd={(weight, hasBag) => addToCart(product, weight, hasBag)}
                />
            )}
        </div>
    )
}
