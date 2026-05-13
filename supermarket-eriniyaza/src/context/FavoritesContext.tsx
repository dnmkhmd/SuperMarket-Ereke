"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

interface FavoritesContextType {
    favorites: string[]
    toggleFavorite: (productId: string) => void
    isFavorite: (productId: string) => boolean
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
    const [favorites, setFavorites] = useState<string[]>([])
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
        const savedFavorites = localStorage.getItem("favorites")
        if (savedFavorites) {
            try {
                setFavorites(JSON.parse(savedFavorites))
            } catch (e) {
                console.error("Failed to parse favorites", e)
            }
        }
    }, [])

    useEffect(() => {
        if (isMounted) {
            localStorage.setItem("favorites", JSON.stringify(favorites))
        }
    }, [favorites, isMounted])

    const toggleFavorite = (productId: string) => {
        setFavorites((prev) =>
            prev.includes(productId)
                ? prev.filter((id) => id !== productId)
                : [...prev, productId]
        )
    }

    const isFavorite = (productId: string) => favorites.includes(productId)

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    )
}

export function useFavorites() {
    const context = useContext(FavoritesContext)
    if (context === undefined) {
        throw new Error("useFavorites must be used within a FavoritesProvider")
    }
    return context
}
