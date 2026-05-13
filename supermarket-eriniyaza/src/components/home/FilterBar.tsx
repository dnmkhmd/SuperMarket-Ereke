"use client"

import React, { useState } from "react"
import * as Slider from "@radix-ui/react-slider"
import { ChevronDown, SlidersHorizontal, X, ArrowUpDown, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type SortOption = "default" | "price-asc" | "price-desc" | "newest" | "popular"

export interface Filters {
    sort: SortOption
    priceRange: [number, number]
    onlySale: boolean
}

interface FilterBarProps {
    onFilterChange: (filters: Filters) => void
    maxPrice: number
}

export function FilterBar({ onFilterChange, maxPrice }: FilterBarProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [sort, setSort] = useState<SortOption>("default")
    const [priceRange, setPriceRange] = useState<[number, number]>([0, maxPrice])
    const [onlySale, setOnlySale] = useState(false)

    const handleApply = () => {
        onFilterChange({ sort, priceRange, onlySale })
        setIsOpen(false)
    }

    const handleReset = () => {
        setSort("default")
        setPriceRange([0, maxPrice])
        setOnlySale(false)
        onFilterChange({ sort: "default", priceRange: [0, maxPrice], onlySale: false })
    }

    const activeCount = (sort !== "default" ? 1 : 0) + (onlySale ? 1 : 0) + (priceRange[0] > 0 || priceRange[1] < maxPrice ? 1 : 0)

    const sortLabels: Record<SortOption, string> = {
        default: "По умолчанию",
        "price-asc": "Цена: по возрастанию",
        "price-desc": "Цена: по убыванию",
        newest: "Новинки",
        popular: "Популярные",
    }

    return (
        <div className="sticky top-16 z-40 w-full bg-background/80 backdrop-blur border-b py-3 mb-6 transition-all">
            <div className="container mx-auto px-4 flex items-center justify-between gap-4 overflow-x-auto whitespace-nowrap scrollbar-hide py-1">
                <div className="flex items-center gap-3">
                    <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setIsOpen(!isOpen)}
                        className={cn("rounded-xl border-2 font-bold h-10 px-4 transition-all hover:border-primary active:scale-95", isOpen && "border-primary bg-primary/5")}
                    >
                        <Filter className="h-4 w-4 mr-2" />
                        <span>Фильтры</span>
                        {activeCount > 0 && (
                            <span className="ml-2 bg-primary text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-in zoom-in">
                                {activeCount}
                            </span>
                        )}
                    </Button>

                    <div className="hidden md:flex items-center gap-2">
                        {Object.entries(sortLabels).map(([key, label]) => (
                            <Button
                                key={key}
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                    setSort(key as SortOption)
                                    onFilterChange({ sort: key as SortOption, priceRange, onlySale })
                                }}
                                className={cn(
                                    "rounded-xl h-10 px-4 font-bold text-xs transition-all hover:bg-muted active:scale-95",
                                    sort === key && "text-primary bg-primary/10 hover:bg-primary/20"
                                )}
                            >
                                {label}
                            </Button>
                        ))}
                    </div>
                </div>

                {activeCount > 0 && (
                    <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={handleReset}
                        className="rounded-xl h-10 px-4 font-bold text-xs text-red-500 hover:text-red-600 hover:bg-red-500/10 active:scale-95"
                    >
                        <X className="h-4 w-4 mr-2" />
                        <span>Сбросить</span>
                    </Button>
                )}
            </div>

            {/* Filter Overlay */}
            {isOpen && (
                <div className="container mx-auto px-4 py-8 space-y-10 animate-in slide-in-from-top-4 duration-300">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {/* Sorting Dropdown (Mobile) */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground">Сортировка</h3>
                            <div className="grid grid-cols-1 gap-2">
                                {(Object.entries(sortLabels) as [SortOption, string][]).map(([key, label]) => (
                                    <button
                                        key={key}
                                        onClick={() => setSort(key)}
                                        className={cn(
                                            "flex items-center justify-between w-full p-4 rounded-2xl border-2 font-bold text-sm transition-all text-left",
                                            sort === key 
                                                ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                                                : "border-border hover:border-primary/40 hover:bg-muted"
                                        )}
                                    >
                                        <span>{label}</span>
                                        <ArrowUpDown className="h-4 w-4" />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div className="space-y-6">
                            <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground flex justify-between items-center">
                                <span>Цена (₸)</span>
                                <span className="text-primary font-black bg-primary/10 px-3 py-1 rounded-full">{priceRange[0]} — {priceRange[1]}</span>
                            </h3>
                            <div className="px-2 pt-6">
                                <Slider.Root
                                    className="relative flex items-center select-none touch-none w-full h-8"
                                    value={priceRange}
                                    max={maxPrice}
                                    min={0}
                                    step={100}
                                    onValueChange={(val) => setPriceRange(val as [number, number])}
                                >
                                    <Slider.Track className="bg-muted relative grow rounded-full h-[8px]">
                                        <Slider.Range className="absolute bg-primary rounded-full h-full" />
                                    </Slider.Track>
                                    <Slider.Thumb className="block w-6 h-6 bg-background border-4 border-primary shadow-xl rounded-full hover:scale-110 focus:outline-none transition-transform cursor-grab active:cursor-grabbing" aria-label="Min price" />
                                    <Slider.Thumb className="block w-6 h-6 bg-background border-4 border-primary shadow-xl rounded-full hover:scale-110 focus:outline-none transition-transform cursor-grab active:cursor-grabbing" aria-label="Max price" />
                                </Slider.Root>
                                <div className="flex justify-between text-xs font-bold text-muted-foreground mt-4">
                                    <span>0 ₸</span>
                                    <span>{maxPrice} ₸</span>
                                </div>
                            </div>
                        </div>

                        {/* Toggles & Misc */}
                        <div className="space-y-6">
                            <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground">Опции</h3>
                            <button
                                onClick={() => setOnlySale(!onlySale)}
                                className={cn(
                                    "flex items-center justify-between w-full p-4 rounded-2xl border-2 font-bold transition-all text-left group",
                                    onlySale 
                                        ? "border-red-500 bg-red-500 text-white shadow-lg shadow-red-500/20" 
                                        : "border-border hover:border-red-500/40 hover:bg-red-500/5 hover:text-red-500"
                                )}
                            >
                                <div className="space-y-1">
                                    <div className="text-sm font-black">Только акционные</div>
                                    <div className={cn("text-[10px] uppercase tracking-widest", onlySale ? "text-white/80" : "text-muted-foreground")}>Показывать только товары со скидкой</div>
                                </div>
                                <div className={cn(
                                    "w-12 h-6 rounded-full relative transition-colors border shadow-inner",
                                    onlySale ? "bg-white/20 border-white/20" : "bg-muted border-border"
                                )}>
                                    <div className={cn(
                                        "absolute top-1 left-1 w-4 h-4 rounded-full transition-all shadow-md",
                                        onlySale ? "translate-x-6 bg-white" : "bg-muted-foreground/40"
                                    )} />
                                </div>
                            </button>
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-8 border-t">
                        <Button variant="ghost" className="rounded-2xl h-12 px-8 font-bold" onClick={() => setIsOpen(false)}>Отмена</Button>
                        <Button className="rounded-2xl h-12 px-12 font-black shadow-xl shadow-primary/20" onClick={handleApply}>Применить</Button>
                    </div>
                </div>
            )}
        </div>
    )
}
