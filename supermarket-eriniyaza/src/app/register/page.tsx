"use client"

import React, { useState } from "react"
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ShoppingBasket, Mail, Lock, User, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

export default function RegisterPage() {
    const { register } = useAuth()
    const router = useRouter()

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; confirmPassword?: string; general?: string }>({})

    const validate = () => {
        const newErrors: typeof errors = {}
        if (!name.trim()) newErrors.name = "Имя обязательно"
        
        if (!email) {
            newErrors.email = "Email обязателен"
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Неверный формат email"
        }

        if (!password) {
            newErrors.password = "Пароль обязателен"
        } else if (password.length < 6) {
            newErrors.password = "Минимум 6 символов"
        }

        if (password !== confirmPassword) {
            newErrors.confirmPassword = "Пароли не совпадают"
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!validate()) return

        setIsLoading(true)
        setErrors({})

        const result = await register({ name, email, password })
        if (result.success) {
            router.push("/")
        } else {
            setErrors({ general: result.message })
        }
        setIsLoading(false)
    }

    return (
        <div className="min-h-[90vh] flex items-center justify-center p-4 bg-muted/30">
            <div className="max-w-md w-full animate-in fade-in zoom-in duration-500">
                {/* Logo Section */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center gap-2 group">
                        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform">
                            <ShoppingBasket className="h-7 w-7 text-white" />
                        </div>
                        <span className="text-2xl font-black tracking-tighter">ERNIYAZ</span>
                    </Link>
                    <h1 className="text-3xl font-black mt-6 tracking-tight">Создать аккаунт</h1>
                    <p className="text-muted-foreground font-medium mt-2">Присоединяйтесь к нам для лучших покупок</p>
                </div>

                {/* Card */}
                <div className="bg-background rounded-[32px] border shadow-2xl shadow-primary/5 p-8 md:p-10">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {errors.general && (
                            <div className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-center gap-3 text-sm font-bold border border-red-100 animate-in slide-in-from-top-2">
                                <AlertCircle className="h-5 w-5 shrink-0" />
                                {errors.general}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Имя</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                <Input 
                                    placeholder="Иван Иванов"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className={cn(
                                        "h-14 pl-12 rounded-2xl bg-muted/30 border-none focus-visible:ring-primary/20 text-lg transition-all",
                                        errors.name && "ring-2 ring-red-500/50 bg-red-50/30"
                                    )}
                                />
                            </div>
                            {errors.name && <p className="text-[10px] text-red-500 font-bold ml-1 uppercase">{errors.name}</p>}
                        </div>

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

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Пароль</label>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                    <Input 
                                        type="password"
                                        placeholder="••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className={cn(
                                            "h-14 pl-10 rounded-2xl bg-muted/30 border-none focus-visible:ring-primary/20 text-lg transition-all",
                                            errors.password && "ring-2 ring-red-500/50 bg-red-50/30"
                                        )}
                                    />
                                </div>
                                {errors.password && <p className="text-[10px] text-red-500 font-bold ml-1 uppercase">{errors.password}</p>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Повтор</label>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                    <Input 
                                        type="password"
                                        placeholder="••••••"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className={cn(
                                            "h-14 pl-10 rounded-2xl bg-muted/30 border-none focus-visible:ring-primary/20 text-lg transition-all",
                                            errors.confirmPassword && "ring-2 ring-red-500/50 bg-red-50/30"
                                        )}
                                    />
                                </div>
                                {errors.confirmPassword && <p className="text-[10px] text-red-500 font-bold ml-1 uppercase">{errors.confirmPassword}</p>}
                            </div>
                        </div>

                        <Button 
                            type="submit" 
                            disabled={isLoading}
                            className="w-full h-14 rounded-2xl text-lg font-black shadow-xl shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all mt-4"
                        >
                            {isLoading ? (
                                <div className="flex items-center gap-2">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    <span>Создаем...</span>
                                </div>
                            ) : (
                                <span className="flex items-center gap-2">Зарегистрироваться <ArrowRight className="h-5 w-5" /></span>
                            )}
                        </Button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-muted-foreground font-medium">
                            Уже есть аккаунт?{" "}
                            <Link href="/login" className="text-primary font-black hover:underline underline-offset-4">
                                Войти
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-muted-foreground/40 font-black text-[10px] uppercase tracking-tighter justify-center">
                        <CheckCircle2 className="h-3 w-3" />
                        <span>Безопасно</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground/40 font-black text-[10px] uppercase tracking-tighter justify-center">
                        <CheckCircle2 className="h-3 w-3" />
                        <span>Конфиденциально</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
