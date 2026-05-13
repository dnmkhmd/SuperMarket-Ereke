"use client"

import React, { useState } from "react"
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ShoppingBasket, Mail, Lock, ArrowRight, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export default function LoginPage() {
    const { login } = useAuth()
    const router = useRouter()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({})

    const validate = () => {
        const newErrors: typeof errors = {}
        if (!email) {
            newErrors.email = "Email обязателен"
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Неверный формат email"
        }

        if (!password) {
            newErrors.password = "Пароль обязателен"
        } else if (password.length < 6) {
            newErrors.password = "Пароль должен быть не менее 6 символов"
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!validate()) return

        setIsLoading(true)
        setErrors({})

        const result = await login(email, password)
        if (result.success) {
            router.push("/")
        } else {
            setErrors({ general: result.message })
        }
        setIsLoading(false)
    }

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-4 bg-muted/30">
            <div className="max-w-md w-full animate-in fade-in zoom-in duration-500">
                {/* Logo Section */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center gap-2 group">
                        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                            <ShoppingBasket className="h-7 w-7 text-white" />
                        </div>
                        <span className="text-2xl font-black tracking-tighter">ERNIYAZ</span>
                    </Link>
                    <h1 className="text-3xl font-black mt-6 tracking-tight">C возвращением!</h1>
                    <p className="text-muted-foreground font-medium mt-2">Войдите в свой аккаунт для покупок</p>
                </div>

                {/* Card */}
                <div className="bg-background rounded-[32px] border shadow-2xl shadow-primary/5 p-8 md:p-10">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {errors.general && (
                            <div className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-center gap-3 text-sm font-bold border border-red-100 animate-in slide-in-from-top-2">
                                <AlertCircle className="h-5 w-5 shrink-0" />
                                {errors.general}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Email</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                <Input 
                                    type="email"
                                    placeholder="your@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={cn(
                                        "h-14 pl-12 rounded-2xl bg-muted/30 border-none focus-visible:ring-primary/20 text-lg transition-all",
                                        errors.email && "ring-2 ring-red-500/50 bg-red-50/30"
                                    )}
                                />
                            </div>
                            {errors.email && <p className="text-[10px] text-red-500 font-bold ml-1 uppercase">{errors.email}</p>}
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center ml-1">
                                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Пароль</label>
                                <button type="button" className="text-[10px] font-black uppercase text-primary hover:underline">Забыли?</button>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                <Input 
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={cn(
                                        "h-14 pl-12 rounded-2xl bg-muted/30 border-none focus-visible:ring-primary/20 text-lg transition-all",
                                        errors.password && "ring-2 ring-red-500/50 bg-red-50/30"
                                    )}
                                />
                            </div>
                            {errors.password && <p className="text-[10px] text-red-500 font-bold ml-1 uppercase">{errors.password}</p>}
                        </div>

                        <Button 
                            type="submit" 
                            disabled={isLoading}
                            className="w-full h-14 rounded-2xl text-lg font-black shadow-xl shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all"
                        >
                            {isLoading ? (
                                <div className="flex items-center gap-2">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    <span>Вход...</span>
                                </div>
                            ) : (
                                <span className="flex items-center gap-2">Войти <ArrowRight className="h-5 w-5" /></span>
                            )}
                        </Button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-muted-foreground font-medium">
                            Нет аккаунта?{" "}
                            <Link href="/register" className="text-primary font-black hover:underline underline-offset-4">
                                Зарегистрироваться
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Footer security badge */}
                <div className="mt-8 flex items-center justify-center gap-2 text-muted-foreground/40 font-black text-[10px] uppercase tracking-tighter">
                    <Lock className="h-3 w-3" />
                    <span>Secure encrypted connection</span>
                </div>
            </div>
        </div>
    )
}
