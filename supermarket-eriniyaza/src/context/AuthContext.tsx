"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { getUsersAction, registerUserAction } from "@/lib/auth-actions"

export interface User {
    id: string;
    name: string;
    email: string;
    balance: number;
    password?: string;
}

interface AuthContextType {
    user: Omit<User, "password"> | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
    register: (userData: Omit<User, "id" | "balance"> & { password: string }) => Promise<{ success: boolean; message?: string }>;
    logout: () => void;
    topUp: (amount: number) => void;
    spendBalance: (amount: number) => boolean;
    updateProfile: (name: string, email: string) => Promise<{ success: boolean; message?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<Omit<User, "password"> | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    // Helper to get/set balance from localStorage safely
    const getUserBalance = (userId: string): number => {
        if (typeof window === "undefined") return 0;
        const balances = JSON.parse(localStorage.getItem("erniyaz_user_balances") || "{}");
        return balances[userId] || 0;
    };

    const setUserBalance = (userId: string, amount: number) => {
        if (typeof window === "undefined") return;
        const balances = JSON.parse(localStorage.getItem("erniyaz_user_balances") || "{}");
        balances[userId] = amount;
        localStorage.setItem("erniyaz_user_balances", JSON.stringify(balances));
    };

    // Load user session from localStorage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem("current_user")
        if (storedUser) {
            try {
                const parsedUser = JSON.parse(storedUser);
                // Sync latest balance from our dedicated balances storage
                const latestBalance = getUserBalance(parsedUser.id);
                setUser({ ...parsedUser, balance: latestBalance });
            } catch (e) {
                console.error("Failed to parse current user session", e)
            }
        }
        setIsLoading(false)
    }, [])

    const login = async (email: string, password: string) => {
        await new Promise(r => setTimeout(r, 800))

        const allUsers = await getUsersAction()
        const foundUser = allUsers.find((u) => u.email === email && u.password === password)

        if (foundUser) {
            const { password: _, ...publicUser } = foundUser;
            // Load balance from storage
            const balance = getUserBalance(publicUser.id);
            const userWithBalance = { ...publicUser, balance };
            
            setUser(userWithBalance)
            localStorage.setItem("current_user", JSON.stringify(userWithBalance))
            return { success: true }
        }

        return { success: false, message: "Пользователь не найден или неверный пароль" }
    }

    const register = async (userData: Omit<User, "id" | "balance"> & { password: string }) => {
        await new Promise(r => setTimeout(r, 800))

        const allUsers = await getUsersAction()
        if (allUsers.find((u) => u.email === userData.email)) {
            return { success: false, message: "Email уже используется" }
        }

        const newUser: User = {
            ...userData,
            id: Date.now().toString(),
            balance: 0
        }

        const result = await registerUserAction(newUser)
        
        if (result.success) {
            const { password: _, ...publicUser } = newUser;
            // Initialize balance in storage
            setUserBalance(publicUser.id, 0);
            
            setUser(publicUser)
            localStorage.setItem("current_user", JSON.stringify(publicUser))
            return { success: true }
        }

        return { success: false, message: result.message || "Ошибка регистрации" }
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem("current_user")
    }

    const topUp = (amount: number) => {
        if (!user) return;
        const newBalance = user.balance + amount;
        const updatedUser = { ...user, balance: newBalance };
        
        setUser(updatedUser);
        setUserBalance(user.id, newBalance);
        localStorage.setItem("current_user", JSON.stringify(updatedUser));
    };

    const spendBalance = (amount: number): boolean => {
        if (!user || user.balance < amount) return false;
        
        const newBalance = user.balance - amount;
        const updatedUser = { ...user, balance: newBalance };
        
        setUser(updatedUser);
        setUserBalance(user.id, newBalance);
        localStorage.setItem("current_user", JSON.stringify(updatedUser));
        return true;
    };

    const updateProfile = async (name: string, email: string) => {
        if (!user) return { success: false, message: "Вы не авторизованы" };
        
        await new Promise(r => setTimeout(r, 500));
        
        const updatedUser = { ...user, name, email };
        
        setUser(updatedUser);
        localStorage.setItem("current_user", JSON.stringify(updatedUser));
        
        // Note: In a real app, we would also update the users.json via an action
        // but since we are using local session as source of truth for now, this works.
        
        return { success: true };
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, register, logout, topUp, spendBalance, updateProfile }}>
            {!isLoading && children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}
