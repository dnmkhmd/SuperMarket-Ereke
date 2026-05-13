"use client"

import React, { createContext, useContext, useState, useEffect, useMemo } from "react"
import { products, categories, Product } from "@/lib/data"

interface SearchContextType {
    query: string
    setQuery: (q: string) => void
    results: Product[]
    isSearching: boolean
}

const SearchContext = createContext<SearchContextType | undefined>(undefined)

export function SearchProvider({ children }: { children: React.ReactNode }) {
    const [query, setQuery] = useState("")
    const [debouncedQuery, setDebouncedQuery] = useState("")

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(query)
        }, 300)
        return () => clearTimeout(timer)
    }, [query])

    const results = useMemo(() => {
        if (!debouncedQuery.trim()) return []
        const q = debouncedQuery.toLowerCase()
        return products.filter((p) => {
            const categoryName = categories.find((c) => c.id === p.category)?.name.toLowerCase() || ""
            return p.name.toLowerCase().includes(q) || categoryName.includes(q)
        })
    }, [debouncedQuery])

    return (
        <SearchContext.Provider
            value={{
                query,
                setQuery,
                results,
                isSearching: !!query.trim(),
            }}
        >
            {children}
        </SearchContext.Provider>
    )
}

export function useSearch() {
    const context = useContext(SearchContext)
    if (context === undefined) {
        throw new Error("useSearch must be used within a SearchProvider")
    }
    return context
}
