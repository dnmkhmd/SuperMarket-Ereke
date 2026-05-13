"use client"

import * as React from "react"
import Image from "next/image"
import { Product } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Plus, ShoppingCart, Heart } from "lucide-react"
import { useCart } from "@/context/CartContext"
import { WeightItemModal } from "./WeightItemModal"
import { useFavorites } from "@/context/FavoritesContext"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface ProductCardProps {
    product: Product
}

export function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart()
    const { toggleFavorite, isFavorite } = useFavorites()
    const [isMounted, setIsMounted] = React.useState(false)
    const [isWeightModalOpen, setIsWeightModalOpen] = React.useState(false)

    React.useEffect(() => {
        setIsMounted(true)
    }, [])

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (product.isByWeight) {
            setIsWeightModalOpen(true)
        } else {
            addToCart(product)
        }
    }

    const handleToggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        toggleFavorite(product.id)
    }

    if (!isMounted) return null

    const favorited = isFavorite(product.id)

    const badgeLabels = {
        sale: { text: "Акция", color: "bg-red-500" },
        new: { text: "Новинка", color: "bg-emerald-500" },
        popular: { text: "Хит продаж", color: "bg-orange-500" },
    }

    const getSafeSrc = (src: string) => {
        if (!src || src.startsWith('http')) {
            return '/images/products/placeholder.jpg';
        }
        return src;
    };

    return (
        <div className="group relative overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm transition-all hover:shadow-xl hover:translate-y-[-4px] min-w-[220px] dark:border-border/40">
            {/* Изображение товара */}
            <Link href={`/product/${product.id}`} className="block relative overflow-hidden h-[180px] bg-muted/20">
                <Image
                    src={getSafeSrc(product.image)}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    onError={(e) => {
                        e.currentTarget.src = '/images/products/placeholder.jpg'
                    }}
                />
                
                {/* Бейджи */}
                {product.badge && badgeLabels[product.badge] && (
                    <div className={cn("absolute top-3 left-3 text-white text-[10px] font-black uppercase px-2 py-1 rounded-lg shadow-lg z-10", badgeLabels[product.badge].color)}>
                        {badgeLabels[product.badge].text}
                    </div>
                )}

                {/* Избранное */}
                <button
                    onClick={handleToggleFavorite}
                    className="absolute top-3 right-3 z-10 p-2 rounded-xl bg-background/80 backdrop-blur-md border shadow-sm transition-all hover:scale-110 hover:bg-background active:scale-95"
                >
                    <Heart className={cn("h-4 w-4 transition-colors", favorited ? "fill-red-500 text-red-500" : "text-muted-foreground")} />
                </button>
            </Link>

            {/* Контент */}
            <div className="p-4 flex flex-col justify-between min-h-[140px]">
                <div className="space-y-1">
                    <Link href={`/product/${product.id}`}>
                        <h3 className="font-bold tracking-tight text-lg leading-tight line-clamp-2 hover:text-primary transition-colors">
                            {product.name}
                        </h3>
                    </Link>
                    <p className="text-sm text-muted-foreground font-medium">
                        {product.isByWeight ? `Цена за кг` : product.weight}
                    </p>
                </div>

                <div className="flex items-end justify-between mt-4">
                    <div className="flex flex-col">
                        <div className="flex items-baseline space-x-1">
                            <span className="font-black text-xl text-primary">
                                {product.isByWeight ? `${product.pricePerKg} ₸` : `${product.price} ₸`}
                            </span>
                            {product.isByWeight && <span className="text-xs font-bold text-muted-foreground">/ кг</span>}
                        </div>
                        {product.oldPrice && (
                            <span className="text-xs text-muted-foreground/60 line-through font-medium">
                                {product.oldPrice} ₸
                            </span>
                        )}
                    </div>

                    <Button 
                        size="icon" 
                        className="rounded-xl shadow-lg shadow-primary/20 h-10 w-10 shrink-0" 
                        onClick={handleAddToCart}
                    >
                        {product.isByWeight ? <Plus className="h-5 w-5" /> : <ShoppingCart className="h-5 w-5" />}
                        <span className="sr-only">В корзину</span>
                    </Button>
                </div>
            </div>

            {/* Модальное окно для весовых товаров */}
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
