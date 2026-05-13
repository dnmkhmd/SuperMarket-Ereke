"use client"

import React, { useMemo, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { useOrders, OrderStatus } from "@/context/OrdersContext"
import { CheckCircle2, Clock, MapPin, Package, Truck, ArrowLeft, MoreVertical, CreditCard, Play, ShoppingCart } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Image from "next/image"

export default function OrderDetailPage() {
    const { id } = useParams()
    const router = useRouter()
    const { getOrder } = useOrders()
    const [simulatedStatus, setSimulatedStatus] = useState<OrderStatus | null>(null)

    const order = useMemo(() => getOrder(id as string), [id, getOrder])

    const currentStatus = simulatedStatus || order?.status || "accepted"

    const statuses: { id: OrderStatus, label: string, icon: any }[] = [
        { id: "accepted", label: "Принят", icon: CheckCircle2 },
        { id: "preparing", label: "Готовится", icon: Package },
        { id: "delivering", label: "В пути", icon: Truck },
        { id: "delivered", label: "Доставлен", icon: CheckCircle2 },
    ]

    const handleSimulate = () => {
        const currentIndex = statuses.findIndex(s => s.id === currentStatus)
        const nextIndex = (currentIndex + 1) % statuses.length
        setSimulatedStatus(statuses[nextIndex].id)
    }

    if (!order) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center p-4 min-h-[60vh]">
                <h1 className="text-2xl font-bold mb-4">Заказ не найден</h1>
                <Button onClick={() => router.push("/orders")} className="rounded-xl">
                    Вернуться к заказам
                </Button>
            </div>
        )
    }

    const currentStatusIndex = statuses.findIndex(s => s.id === currentStatus)
    const isDelivered = currentStatus === "delivered"

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <div className="max-w-4xl mx-auto space-y-10">
                
                {/* Header */}
                <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" className="rounded-2xl border bg-background shadow-sm" asChild>
                            <Link href="/orders">
                                <ArrowLeft className="h-6 w-6" />
                            </Link>
                        </Button>
                        <div>
                            <h1 className="text-3xl font-black tracking-tight">Заказ №{order.id.slice(0, 8).toUpperCase()}</h1>
                            <p className="text-sm text-muted-foreground font-bold uppercase tracking-widest mt-1">
                                {new Date(order.date).toLocaleString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button 
                            variant="outline" 
                            size="sm" 
                            className="rounded-xl h-10 px-4 font-black text-[10px] uppercase tracking-widest gap-2 bg-primary/5 hover:bg-primary/10 border-primary/20 text-primary transition-all shadow-sm"
                            onClick={handleSimulate}
                        >
                            <Play className="h-3.5 w-3.5 fill-current" />
                            Симулировать статус
                        </Button>
                        <Button variant="outline" size="icon" className="rounded-2xl hidden sm:flex bg-background shadow-sm">
                            <MoreVertical className="h-5 w-5" />
                        </Button>
                    </div>
                </div>

                {/* Stepper Status */}
                <div className="bg-background rounded-[40px] border p-8 md:p-12 shadow-2xl shadow-muted/10 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-50" />
                    <div className="relative flex justify-between items-center max-w-2xl mx-auto">
                        <div className="absolute top-1/2 left-0 right-0 h-1 bg-muted -translate-y-1/2 z-0" />
                        <div 
                            className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 z-0 transition-all duration-1000 ease-in-out shadow-[0_0_15px_rgba(var(--primary),0.5)]" 
                            style={{ width: `${(currentStatusIndex / (statuses.length - 1)) * 100}%` }}
                        />
                        
                        {statuses.map((status, idx) => {
                            const Icon = status.icon
                            const isActive = idx <= currentStatusIndex
                            const isCurrent = idx === currentStatusIndex
                            
                            return (
                                <div key={status.id} className="relative z-10 flex flex-col items-center gap-4">
                                    <div className={cn(
                                        "w-14 h-14 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-all duration-700 border-4",
                                        isActive 
                                            ? "bg-primary border-primary text-primary-foreground shadow-2xl shadow-primary/30 scale-110" 
                                            : "bg-background border-muted text-muted-foreground scale-100",
                                        isCurrent && "ring-[8px] ring-primary/10 animate-pulse"
                                    )}>
                                        <Icon className={cn("h-7 w-7 md:h-10 md:w-10 transition-transform duration-500", isCurrent && "scale-110")} />
                                    </div>
                                    <span className={cn(
                                        "text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] text-center max-w-[100px] leading-tight transition-all duration-500",
                                        isActive ? "text-foreground opacity-100" : "text-muted-foreground opacity-50"
                                    )}>
                                        {status.label}
                                    </span>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Delivery Success Message - Appears when delivered */}
                {isDelivered && (
                    <div className="bg-emerald-500 rounded-[40px] p-8 md:p-10 text-white shadow-2xl shadow-emerald-500/20 animate-in fade-in slide-in-from-top-4 duration-700">
                        <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                            <div className="w-24 h-24 rounded-3xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/30 shadow-inner scale-110">
                                <CheckCircle2 className="h-14 w-14 text-white" strokeWidth={2.5} />
                            </div>
                            <div className="flex-1 space-y-4">
                                <div>
                                    <h2 className="text-3xl font-black tracking-tight mb-2">Заказ доставлен!</h2>
                                    <p className="text-emerald-50 font-bold text-lg leading-relaxed">
                                        Спасибо, что выбрали ERNIYAZ. Приятного аппетита! 🛒
                                    </p>
                                </div>
                                <Button 
                                    asChild
                                    className="bg-white text-emerald-600 hover:bg-emerald-50 rounded-2xl h-14 px-8 font-black text-lg transition-all shadow-xl shadow-emerald-700/20 active:scale-95 group"
                                >
                                    <Link href="/">
                                        <ShoppingCart className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
                                        Вернуться к покупкам
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    {/* Summary Info */}
                    <div className="space-y-6">
                        <div className="bg-background rounded-[32px] border p-8 space-y-8 shadow-sm">
                            <h3 className="text-xl font-black flex items-center gap-3">
                                <div className="w-1.5 h-6 bg-primary rounded-full" />
                                Детали доставки
                            </h3>
                            
                            <div className="space-y-6">
                                <div className="flex gap-4 group/item">
                                    <div className="bg-muted p-2.5 rounded-2xl h-fit group-hover/item:bg-primary/10 group-hover/item:text-primary transition-colors">
                                        <MapPin className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1.5 opacity-60">Адрес</p>
                                        <p className="font-bold leading-tight text-lg">{order.address}</p>
                                    </div>
                                </div>
                                
                                <div className="flex gap-4 group/item">
                                    <div className="bg-muted p-2.5 rounded-2xl h-fit group-hover/item:bg-primary/10 group-hover/item:text-primary transition-colors">
                                        <Clock className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1.5 opacity-60">Время доставки</p>
                                        <p className="font-bold leading-tight text-lg">{order.deliveryTime}</p>
                                    </div>
                                </div>

                                <div className="flex gap-4 group/item">
                                    <div className="bg-muted p-2.5 rounded-2xl h-fit group-hover/item:bg-primary/10 group-hover/item:text-primary transition-colors">
                                        <CreditCard className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1.5 opacity-60">Оплата</p>
                                        <p className="font-bold leading-tight text-lg underline decoration-primary/30 decoration-2 underline-offset-8">
                                            {order.paymentMethod || "Картой онлайн"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Order Items List */}
                    <div className="bg-background rounded-[32px] border p-8 space-y-8 shadow-sm">
                        <h3 className="text-xl font-black flex items-center gap-3">
                            <div className="w-1.5 h-6 bg-primary rounded-full" />
                            Состав заказа
                        </h3>
                        <div className="space-y-5 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
                            {order.items.map((item, idx) => {
                                const getSafeSrc = (src: string) => {
                                    if (!src || src.startsWith('http')) {
                                        return '/images/products/placeholder.jpg';
                                    }
                                    return src;
                                };

                                return (
                                    <div key={idx} className="flex gap-5 items-center group/prod p-2 rounded-2xl hover:bg-muted/30 transition-all">
                                        <div className="relative h-16 w-16 rounded-2xl overflow-hidden border shrink-0 bg-muted/20 shadow-sm group-hover/prod:shadow-md transition-all">
                                            <Image 
                                                src={getSafeSrc(item.image)} 
                                                alt={item.name} 
                                                fill 
                                                className="object-cover transition-transform duration-500 group-hover/prod:scale-110" 
                                                onError={(e) => {
                                                    e.currentTarget.src = '/images/products/placeholder.jpg'
                                                }}
                                            />
                                        </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-black text-sm truncate group-hover/prod:text-primary transition-colors">{item.name}</h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-wider bg-muted px-2 py-0.5 rounded-lg">
                                                {item.quantity} шт
                                            </span>
                                            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">
                                                {item.isByWeight ? `${item.selectedWeight}г` : item.weight}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="text-right font-black text-base whitespace-nowrap text-primary">
                                        {((item.isByWeight ? (item.pricePerKg! / 1000) * item.selectedWeight! : item.price) * item.quantity).toFixed(0)} ₸
                                    </div>
                                </div>
                            )
                        })}
                        </div>
                        
                        <div className="pt-8 border-t border-dashed space-y-3">
                            {order.discount ? (
                                <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest text-emerald-500 bg-emerald-500/10 px-4 py-3 rounded-2xl border border-emerald-500/20">
                                    <span>Скидка {order.promoCode && `(${order.promoCode})`}</span>
                                    <span className="text-sm">-{order.discount.toFixed(0)} ₸</span>
                                </div>
                            ) : null}
                            <div className="flex justify-between items-end pt-4 px-2">
                                <span className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">Итого коплате</span>
                                <span className="text-4xl font-black text-primary leading-none tracking-tight">{order.total.toFixed(0)} ₸</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-center pt-8 pb-10">
                    <Button variant="ghost" asChild className="rounded-2xl h-14 font-black px-12 group hover:bg-primary/5 transition-all">
                        <Link href="/">
                            <ArrowLeft className="h-5 w-5 mr-3 transition-transform group-hover:-translate-x-1" />
                            Вернуться в магазин
                        </Link>
                    </Button>
                </div>

            </div>
        </div>
    )
}
