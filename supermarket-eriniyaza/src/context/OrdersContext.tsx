"use client"

import React, { createContext, useContext, useState, useEffect, useMemo } from "react"
import { CartItem } from "./CartContext"
import { useAuth } from "./AuthContext"

export type OrderStatus = "accepted" | "preparing" | "delivering" | "delivered"

export interface Order {
    id: string
    userId: string
    date: string
    items: CartItem[]
    total: number
    address: string
    deliveryTime: string
    status: OrderStatus
    discount?: number
    promoCode?: string
    paymentMethod?: string
}

interface OrdersContextType {
    orders: Order[] // This now represents filtered orders for the current user
    addOrder: (order: Omit<Order, "id" | "userId" | "date" | "status">) => string
    getOrder: (id: string) => Order | undefined
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined)

export function OrdersProvider({ children }: { children: React.ReactNode }) {
    const [allOrders, setAllOrders] = useState<Order[]>([])
    const [isMounted, setIsMounted] = useState(false)
    const { user } = useAuth()

    // Filter orders based on the current logged-in user
    const orders = useMemo(() => {
        if (!user) return []
        return allOrders.filter(o => o.userId === user.id)
    }, [allOrders, user])

    useEffect(() => {
        setIsMounted(true)
        const savedOrders = localStorage.getItem("orders")
        if (savedOrders) {
            try {
                setAllOrders(JSON.parse(savedOrders))
            } catch (e) {
                console.error("Failed to parse orders", e)
            }
        }
    }, [])

    useEffect(() => {
        if (isMounted) {
            localStorage.setItem("orders", JSON.stringify(allOrders))
        }
    }, [allOrders, isMounted])

    const addOrder = (orderData: Omit<Order, "id" | "userId" | "date" | "status">) => {
        const newOrder: Order = {
            ...orderData,
            userId: user?.id || "guest",
            id: Math.random().toString(36).substring(2, 11),
            date: new Date().toISOString(),
            status: "accepted",
        }
        setAllOrders((prev) => [newOrder, ...prev])
        return newOrder.id
    }

    const getOrder = (id: string) => allOrders.find((o) => o.id === id)

    return (
        <OrdersContext.Provider value={{ orders, addOrder, getOrder }}>
            {children}
        </OrdersContext.Provider>
    )
}

export function useOrders() {
    const context = useContext(OrdersContext)
    if (context === undefined) {
        throw new Error("useOrders must be used within an OrdersProvider")
    }
    return context
}
