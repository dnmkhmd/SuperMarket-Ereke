"use client"

import React from "react"
import { useOrders, OrderStatus } from "@/context/OrdersContext"
import { useAuth } from "@/context/AuthContext"
import { ShoppingBag, ArrowRight, Package, Clock, CheckCircle2, Truck, Lock, LogIn } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function OrderHistoryPage() {
    const { orders } = useOrders()
    const { user } = useAuth()

    const statusConfig: Record<OrderStatus, { label: string, color: string, icon: any }> = {
        accepted: { label: "Принят", color: "text-blue-500 bg-blue-500/10", icon: CheckCircle2 },
        preparing: { label: "Готовится", color: "text-amber-500 bg-amber-500/10", icon: Package },
        delivering: { label: "В пути", color: "text-primary bg-primary/10", icon: Truck },
        delivered: { label: "Доставлен", color: "text-emerald-500 bg-emerald-500/10", icon: CheckCircle2 },
    }

    // State 1: Not Logged In
    if (!user) {
        return (
            <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in duration-700">
                <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
                    <div className="relative w-32 h-32 bg-background border-4 border-primary/20 rounded-[40px] flex items-center justify-center shadow-2xl rotate-3">
                        <Lock className="h-14 w-14 text-primary" strokeWidth={2.5} />
                    </div>
                </div>
                <div className="max-w-md space-y-4">
                    <h1 className="text-4xl font-black tracking-tight">Доступ ограничен</h1>
                    <p className="text-muted-foreground font-medium text-lg leading-relaxed">
                        Пожалуйста, войдите в свой аккаунт, чтобы увидеть историю ваших заказов и отслеживать их статус.
                    </p>
                </div>
                <Button asChild className="rounded-2xl h-16 px-12 font-black text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all gap-3">
                    <Link href="/login">
                        <LogIn className="h-6 w-6" />
                        Войти в аккаунт
                    </Link>
                </Button>
                <Link href="/register" className="text-sm font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
                    Нет аккаунта? Зарегистрироваться
                </Link>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center gap-6 mb-12">
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight">Мои заказы</h1>
                    {orders.length > 0 && (
                        <div className="bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-2xl text-primary font-black animate-in zoom-in duration-500">
                            {orders.length}
                        </div>
                    )}
                </div>

                {orders.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6">
                        {orders.map((order, idx) => (
                            <Link 
                                key={order.id} 
                                href={`/orders/${order.id}`}
                                className="group relative bg-background rounded-[32px] border p-6 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-8 hover:shadow-2xl hover:border-primary/30 transition-all hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4"
                                style={{ animationDelay: `${idx * 100}ms` }}
                            >
                                <div className="space-y-6 flex-1 min-w-0">
                                    <div className="flex items-center gap-5">
                                        <div className="bg-muted p-4 rounded-[24px] group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                                            <ShoppingBag className="h-7 w-7" />
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="font-black text-2xl truncate">Заказ {order.id.slice(0, 8).toUpperCase()}</h3>
                                            <p className="text-xs text-muted-foreground font-bold uppercase tracking-[0.2em] mt-1">
                                                {new Date(order.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex flex-wrap gap-2">
                                        {order.items.slice(0, 4).map((item, i) => (
                                            <div key={i} className="text-[10px] font-black bg-muted/50 px-3 py-1.5 rounded-xl text-muted-foreground uppercase tracking-tight group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                                {item.name}
                                            </div>
                                        ))}
                                        {order.items.length > 4 && (
                                            <div className="text-[10px] font-black bg-muted/80 px-3 py-1.5 rounded-xl text-muted-foreground uppercase tracking-tight">
                                                +{order.items.length - 4} ещё
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-col md:items-end gap-5 shrink-0">
                                    <div className={cn(
                                        "flex items-center gap-3 px-5 py-2.5 rounded-[18px] text-[11px] font-black uppercase tracking-[0.15em] shadow-sm",
                                        statusConfig[order.status].color
                                    )}>
                                        {React.createElement(statusConfig[order.status].icon, { className: "h-4 w-4" })}
                                        <span>{statusConfig[order.status].label}</span>
                                    </div>
                                    <div className="flex flex-col md:items-end">
                                        <span className="text-4xl font-black text-primary leading-none tracking-tighter">{order.total.toFixed(0)} ₸</span>
                                        <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground mt-3">
                                            <Clock className="h-4 w-4" />
                                            <span>{order.deliveryTime}</span>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-x-3 transition-all hidden lg:block">
                                    <ArrowRight className="h-10 w-10 text-primary/20" />
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <div className="relative">
                            <div className="absolute inset-0 bg-muted/20 blur-[80px] rounded-full" />
                            <div className="relative bg-card border w-32 h-32 rounded-[40px] flex items-center justify-center shadow-xl rotate-6">
                                <ShoppingBag className="h-16 w-16 text-muted-foreground/20" strokeWidth={1.5} />
                            </div>
                        </div>
                        <div className="max-w-md space-y-3">
                            <h2 className="text-3xl font-black">Заказов пока нет</h2>
                            <p className="text-muted-foreground font-medium text-lg">
                                Похоже, вы еще ничего не заказывали. История ваших покупок будет отображаться здесь.
                            </p>
                        </div>
                        <Button asChild className="rounded-2xl h-14 px-12 font-black text-lg shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                            <Link href="/">
                                Перейти к покупкам
                            </Link>
                        </Button>
                    </div>
                )}
            </div>
        </div>
    )
}
