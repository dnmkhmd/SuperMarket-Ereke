"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { Product } from "@/lib/data"
import { calculateCartTotal } from "@/lib/price-utils"

export interface CartItem extends Product {
    cartItemId: string; // Уникальный ID для варианта (id + вес + пакет)
    quantity: number;
    selectedWeight?: number; // в граммах
    hasBag?: boolean;
}

interface CartContextType {
    items: CartItem[]
    addToCart: (product: Product, weight?: number, hasBag?: boolean) => void
    removeFromCart: (cartItemId: string) => void
    updateQuantity: (cartItemId: string, quantity: number) => void
    clearCart: () => void
    cartCount: number
    cartTotal: number
    isCartOpen: boolean
    setIsCartOpen: (open: boolean) => void
    toggleCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([])
    const [isCartOpen, setIsCartOpen] = useState(false)
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
        const savedCart = localStorage.getItem("cart")
        if (savedCart) {
            try {
                setItems(JSON.parse(savedCart))
            } catch (e) {
                console.error("Failed to parse cart", e)
            }
        }
    }, [])

    useEffect(() => {
        if (isMounted) {
            localStorage.setItem("cart", JSON.stringify(items))
        }
    }, [items, isMounted])

    const addToCart = (product: Product, weight?: number, hasBag?: boolean) => {
        setItems((prev) => {
            const cartItemId = `${product.id}-${weight || 'unit'}-${hasBag ? 'bag' : 'nobag'}`;
            
            const existingIndex = prev.findIndex((item) => item.cartItemId === cartItemId);

            if (existingIndex > -1) {
                const newItems = [...prev];
                newItems[existingIndex] = { 
                    ...newItems[existingIndex], 
                    quantity: newItems[existingIndex].quantity + 1 
                };
                return newItems;
            }

            return [...prev, { ...product, cartItemId, quantity: 1, selectedWeight: weight, hasBag: hasBag }];
        })
        setIsCartOpen(true)
    }

    const removeFromCart = (cartItemId: string) => {
        setItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId))
    }

    const updateQuantity = (cartItemId: string, quantity: number) => {
        if (quantity < 1) {
            removeFromCart(cartItemId)
            return
        }
        setItems((prev) =>
            prev.map((item) => (item.cartItemId === cartItemId ? { ...item, quantity } : item))
        )
    }

    const clearCart = () => setItems([])

    const toggleCart = () => setIsCartOpen((prev) => !prev)

    const cartCount = items.reduce((acc, item) => acc + item.quantity, 0)
    
    // Using centralized utility to calculate total
    const cartTotal = calculateCartTotal(items)

    return (
        <CartContext.Provider
            value={{
                items,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                cartCount,
                cartTotal,
                isCartOpen,
                setIsCartOpen,
                toggleCart,
            }}
        >
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext)
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider")
    }
    return context
}
