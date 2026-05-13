"use client"

import React from "react"
import { useSearch } from "@/context/SearchContext"
import Image from "next/image"
import Link from "next/link"
import { Search as SearchIcon, X } from "lucide-react"

export function SearchResults({ onClose }: { onClose: () => void }) {
    const { results, query, setQuery } = useSearch()

    if (!query.trim()) return null

    const highlightText = (text: string, highlight: string) => {
        const parts = text.split(new RegExp(`(${highlight})`, 'gi'))
        return (
            <span>
                {parts.map((part, i) => 
                    part.toLowerCase() === highlight.toLowerCase() ? (
                        <b key={i} className="text-primary">{part}</b>
                    ) : (
                        part
                    )
                )}
            </span>
        )
    }

    return (
        <div className="absolute top-full left-0 right-0 mt-2 bg-background border rounded-2xl shadow-2xl z-[100] max-h-[70vh] overflow-y-auto animate-in fade-in slide-in-from-top-1 duration-200">
            <div className="p-2">
                {results.length > 0 ? (
                    <div className="p-2 space-y-1">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-3 py-1 mb-1">
                            Результаты поиска ({results.length})
                        </p>
                        {results.map((product) => {
                            const getSafeSrc = (src: string) => {
                                if (!src || src.startsWith('http')) {
                                    return '/images/products/placeholder.jpg';
                                }
                                return src;
                            };

                            return (
                                <Link
                                    key={product.id}
                                    href={`/product/${product.id}`}
                                    className="flex items-center gap-4 p-2 rounded-xl hover:bg-muted transition-colors group"
                                    onClick={() => {
                                        setQuery("")
                                        onClose()
                                    }}
                                >
                                    <div className="relative h-12 w-12 rounded-lg overflow-hidden border bg-muted shrink-0">
                                        <Image
                                            src={getSafeSrc(product.image)}
                                        alt={product.name}
                                        fill
                                        className="object-cover"
                                        sizes="48px"
                                        onError={(e) => {
                                            e.currentTarget.src = '/images/products/placeholder.jpg'
                                        }}
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-sm truncate">
                                        {highlightText(product.name, query)}
                                    </h4>
                                    <p className="text-xs text-muted-foreground">
                                        {product.price} ₸
                                    </p>
                                </div>
                                </Link>
                            )
                        })}
                    </div>
                ) : (
                    <div className="p-8 text-center space-y-3">
                        <div className="bg-muted w-12 h-12 rounded-full flex items-center justify-center mx-auto text-muted-foreground">
                            <SearchIcon className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="font-bold">Ничего не найдено</h3>
                            <p className="text-xs text-muted-foreground">
                                Попробуйте изменить запрос
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
