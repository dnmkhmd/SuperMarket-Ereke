"use client"

import { CartProvider } from "@/context/CartContext"
import { ThemeProvider } from "@/components/providers/ThemeProvider"
import { FavoritesProvider } from "@/context/FavoritesContext"
import { OrdersProvider } from "@/context/OrdersContext"
import { SearchProvider } from "@/context/SearchContext"
import { AuthProvider } from "@/context/AuthContext"

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider>
            <AuthProvider>
                <SearchProvider>
                    <FavoritesProvider>
                        <OrdersProvider>
                            <CartProvider>
                                {children}
                            </CartProvider>
                        </OrdersProvider>
                    </FavoritesProvider>
                </SearchProvider>
            </AuthProvider>
        </ThemeProvider>
    )
}
