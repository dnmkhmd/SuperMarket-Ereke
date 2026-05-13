"use client"

import React, { useState, useMemo, useEffect } from "react"
import { useCart, CartItem } from "@/context/CartContext"
import { useOrders } from "@/context/OrdersContext"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import * as Dialog from "@radix-ui/react-dialog"
import { ShoppingBag, ArrowLeft, Trash2, Plus, Minus, CreditCard, Truck, ShieldCheck, MapPin, Clock, Tag, CheckCircle2, AlertCircle, Gift, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { promoCodes } from "@/lib/data"
import { calculateItemPrice } from "@/lib/price-utils"
import { PRICING, DELIVERY_ZONES, DELIVERY_CONFIG } from "@/lib/constants"
import { cn } from "@/lib/utils"

export default function CheckoutPage() {
    const { items, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart()
    const { addOrder } = useOrders()
    const { user, spendBalance } = useAuth()
    const router = useRouter()

    // Form State
    const [address, setAddress] = useState("")
    const [promoInput, setPromoInput] = useState("")
    const [appliedPromo, setAppliedPromo] = useState<{ code: string, type: string, value: number } | null>(null)
    const [promoError, setPromoError] = useState("")
    const [selectedSlot, setSelectedSlot] = useState("")
    const [selectedZone, setSelectedZone] = useState<1 | 2 | 3>(1)
    const [paymentMethod, setPaymentMethod] = useState<"balance" | "card">("card")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isPromoModalOpen, setIsPromoModalOpen] = useState(false)

    // Check for Promo Modal on Mount
    useEffect(() => {
        const hasSeenPromo = sessionStorage.getItem("erniyaz_checkout_promo_seen")
        if (!user && !hasSeenPromo) {
            setIsPromoModalOpen(true)
        }
    }, [user])

    const closePromoModal = () => {
        sessionStorage.setItem("erniyaz_checkout_promo_seen", "true")
        setIsPromoModalOpen(false)
    }

    // Generate Delivery Slots using config
    const slots = useMemo(() => {
        const result: string[] = []
        const today = new Date()
        const tomorrow = new Date(today)
        tomorrow.setDate(today.getDate() + 1)

        DELIVERY_CONFIG.SLOTS.forEach(t => result.push(`Сегодня, ${t}`))
        DELIVERY_CONFIG.SLOTS.forEach(t => result.push(`Завтра, ${t}`))

        return result
    }, [])

    useEffect(() => {
        if (slots.length > 0 && !selectedSlot) {
            setSelectedSlot(slots[0])
        }
    }, [slots, selectedSlot])

    // Calculations using constants
    const deliveryCost = useMemo(() => {
        if (selectedZone === 1) {
            return cartTotal >= PRICING.FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CONFIG.BASE_FEE
        }
        if (selectedZone === 2) return DELIVERY_CONFIG.ZONE_2_FEE
        return DELIVERY_CONFIG.ZONE_3_FEE
    }, [selectedZone, cartTotal])

    const discountAmount = useMemo(() => {
        if (!appliedPromo) return 0
        if (appliedPromo.type === "percent") {
            return (cartTotal * appliedPromo.value) / 100
        }
        return appliedPromo.value
    }, [appliedPromo, cartTotal])

    const finalTotal = cartTotal - discountAmount + deliveryCost

    // Handlers
    const handleApplyPromo = () => {
        const promo = promoCodes.find(p => p.code.toUpperCase() === promoInput.toUpperCase())
        if (promo) {
            setAppliedPromo(promo)
            setPromoError("")
        } else {
            setPromoError("Неверный промокод")
            setAppliedPromo(null)
        }
    }

    const handleSubmitOrder = async () => {
        if (!address.trim()) {
            alert("Пожалуйста, введите адрес доставки")
            return
        }

        if (paymentMethod === "balance") {
            if (!user) {
                alert("Войдите в аккаунт, чтобы оплатить с баланса")
                return
            }
            if (user.balance < finalTotal) {
                alert("Недостаточно средств на балансе. Пожалуйста, пополните баланс в настройках или выберите оплату картой.")
                return
            }
        }

        setIsSubmitting(true)

        // If paying with balance, deduct it
        if (paymentMethod === "balance") {
            const success = spendBalance(finalTotal)
            if (!success) {
                setIsSubmitting(false)
                alert("Ошибка при списании средств. Попробуйте еще раз.")
                return
            }
        }

        // Simulate API call
        await new Promise(r => setTimeout(r, 1500))

        const orderId = addOrder({
            items,
            total: finalTotal,
            address,
            deliveryTime: selectedSlot,
            discount: discountAmount,
            promoCode: appliedPromo?.code,
            paymentMethod: paymentMethod === "balance" ? "Счет (Баланс)" : "Банковская карта"
        })

        clearCart()
        router.push(`/orders/${orderId}`)
    }

    if (items.length === 0 || cartTotal < PRICING.MIN_ORDER_AMOUNT) {
        return (
            <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
                <div className="bg-background rounded-[40px] p-12 text-center shadow-2xl border max-w-lg w-full space-y-8 animate-in fade-in zoom-in duration-500">
                    <div className="relative mx-auto w-24 h-24">
                        <div className="absolute inset-0 bg-primary/10 blur-2xl rounded-full animate-pulse" />
                        <div className="relative bg-card border-2 border-primary/20 w-24 h-24 rounded-[32px] flex items-center justify-center shadow-xl">
                            <ShoppingBag className="h-12 w-12 text-primary/40" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <h2 className="text-3xl font-black tracking-tight text-foreground">
                            {items.length === 0 ? "Корзина пуста" : `Минимальный заказ ${PRICING.MIN_ORDER_AMOUNT} ₸`}
                        </h2>
                        <p className="text-muted-foreground font-medium leading-relaxed">
                            {items.length === 0
                                ? "Добавьте товары в корзину, чтобы начать оформление заказа."
                                : `Ваш текущий заказ на сумму ${cartTotal} ₸. Пожалуйста, добавьте товаров ещё на ${PRICING.MIN_ORDER_AMOUNT - cartTotal} ₸.`}
                        </p>
                    </div>
                    <Button asChild className="rounded-2xl h-14 px-10 font-bold text-lg shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                        <Link href="/">Вернуться в каталог</Link>
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-muted/30 dark:bg-muted/5 transition-colors pb-20">
            <div className="container mx-auto px-4 py-8 md:py-12">
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-center gap-6 mb-10">
                        <Button variant="ghost" size="icon" className="rounded-2xl border bg-background shadow-sm" asChild>
                            <Link href="/">
                                <ArrowLeft className="h-6 w-6" />
                            </Link>
                        </Button>
                        <div>
                            <h1 className="text-3xl md:text-4xl font-black tracking-tight">Оформление заказа</h1>
                            <p className="text-muted-foreground font-medium text-sm">Проверьте данные и выберите удобное время</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* LEFT COLUMN: Forms */}
                        <div className="lg:col-span-8 space-y-8">

                            {/* 1. Доставка */}
                            <section className="bg-background rounded-[32px] p-6 md:p-8 shadow-sm border border-border/50 space-y-8">
                                <div className="flex items-center gap-4">
                                    <div className="bg-primary/10 p-3 rounded-2xl text-primary">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <h2 className="text-2xl font-black">Адрес и зона доставки</h2>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-sm font-black uppercase tracking-widest text-muted-foreground ml-1">Ваш адрес</label>
                                    <Input
                                        placeholder="Улица, дом, квартира..."
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                        className="h-14 rounded-2xl bg-muted/30 border-none px-6 text-lg focus-visible:ring-primary/20"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {DELIVERY_ZONES.map((zone) => (
                                        <button
                                            key={zone.id}
                                            onClick={() => setSelectedZone(zone.id as any)}
                                            className={cn(
                                                "p-4 rounded-2xl border-2 text-left transition-all relative group",
                                                selectedZone === zone.id
                                                    ? "border-primary bg-primary/5 shadow-md"
                                                    : "border-border hover:border-primary/30"
                                            )}
                                        >
                                            <div className="text-sm font-black mb-1">{zone.name}</div>
                                            <div className="text-xs text-muted-foreground font-bold">{zone.description}</div>
                                            {selectedZone === zone.id && (
                                                <div className="absolute top-3 right-3 bg-primary text-white rounded-full p-1">
                                                    <CheckCircle2 className="h-3 w-3" />
                                                </div>
                                            )}
                                        </button>
                                    ))}
                                </div>

                                {/* Mini Map Visualization (SVG-based) */}
                                <div className="relative aspect-[2/1] w-full rounded-2xl overflow-hidden border bg-muted/20">
                                    <svg viewBox="0 0 400 200" className="w-full h-full opacity-60">
                                        <circle cx="200" cy="100" r="95" className={cn("fill-primary/5 stroke-primary/10", selectedZone === 3 && "fill-primary/20")} strokeWidth="2" />
                                        <circle cx="200" cy="100" r="60" className={cn("fill-primary/10 stroke-primary/20", selectedZone === 2 && "fill-primary/30")} strokeWidth="2" />
                                        <circle cx="200" cy="100" r="30" className={cn("fill-primary/20 stroke-primary/30", selectedZone === 1 && "fill-primary/40")} strokeWidth="2" />
                                        <path d="M190 90 L210 110 M210 90 L190 110" className="stroke-primary" strokeWidth="3" />
                                    </svg>
                                    <div className="absolute bottom-4 left-4 right-4 bg-background/80 backdrop-blur p-3 rounded-xl border flex items-center gap-3">
                                        <AlertCircle className="h-5 w-5 text-primary shrink-0" />
                                        <p className="text-[10px] font-bold text-muted-foreground leading-tight uppercase tracking-tight">Выберите зону, соответствующую вашему адресу на схеме выше.</p>
                                    </div>
                                </div>
                            </section>

                            {/* 2. Время доставки */}
                            <section className="bg-background rounded-[32px] p-6 md:p-8 shadow-sm border border-border/50 space-y-8">
                                <div className="flex items-center gap-4">
                                    <div className="bg-primary/10 p-3 rounded-2xl text-primary">
                                        <Clock className="h-6 w-6" />
                                    </div>
                                    <h2 className="text-2xl font-black">Время доставки</h2>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                                    {slots.map((slot) => (
                                        <button
                                            key={slot}
                                            onClick={() => setSelectedSlot(slot)}
                                            className={cn(
                                                "p-3 rounded-xl border-2 text-[10px] font-black uppercase text-center transition-all leading-tight tracking-tighter",
                                                selectedSlot === slot
                                                    ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                                    : "border-border hover:border-primary/40 hover:bg-muted"
                                            )}
                                        >
                                            {slot}
                                        </button>
                                    ))}
                                </div>
                            </section>

                            {/* 3. Способ оплаты */}
                            <section className="bg-background rounded-[32px] p-6 md:p-8 shadow-sm border border-border/50 space-y-8">
                                <div className="flex items-center gap-4">
                                    <div className="bg-primary/10 p-3 rounded-2xl text-primary">
                                        <CreditCard className="h-6 w-6" />
                                    </div>
                                    <h2 className="text-2xl font-black">Способ оплаты</h2>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <button
                                        onClick={() => setPaymentMethod("card")}
                                        className={cn(
                                            "p-6 rounded-2xl border-2 text-left transition-all relative group",
                                            paymentMethod === "card"
                                                ? "border-primary bg-primary/5 shadow-md"
                                                : "border-border hover:border-primary/30"
                                        )}
                                    >
                                        <div className="flex items-center gap-4 mb-2">
                                            <div className="bg-background p-2 rounded-lg border shadow-sm group-hover:scale-110 transition-transform">
                                                <CreditCard className="h-5 w-5 text-primary" />
                                            </div>
                                            <span className="font-black text-sm uppercase tracking-tight">Банковская карта</span>
                                        </div>
                                        <p className="text-xs text-muted-foreground font-bold">Оплата онлайн любой картой</p>
                                        {paymentMethod === "card" && (
                                            <div className="absolute top-3 right-3 bg-primary text-white rounded-full p-1">
                                                <CheckCircle2 className="h-3 w-3" />
                                            </div>
                                        )}
                                    </button>

                                    <button
                                        onClick={() => setPaymentMethod("balance")}
                                        className={cn(
                                            "p-6 rounded-2xl border-2 text-left transition-all relative group",
                                            paymentMethod === "balance"
                                                ? "border-primary bg-primary/5 shadow-md"
                                                : "border-border hover:border-primary/30",
                                            !user && "opacity-50 cursor-not-allowed"
                                        )}
                                    >
                                        <div className="flex items-center gap-4 mb-2">
                                            <div className="bg-background p-2 rounded-lg border shadow-sm group-hover:scale-110 transition-transform">
                                                <ShieldCheck className="h-5 w-5 text-primary" />
                                            </div>
                                            <span className="font-black text-sm uppercase tracking-tight">Мой баланс</span>
                                        </div>
                                        <p className="text-xs text-muted-foreground font-bold">
                                            {user ? `Доступно: ${user.balance.toLocaleString()} ₸` : "Войдите для оплаты с баланса"}
                                        </p>
                                        {paymentMethod === "balance" && (
                                            <div className="absolute top-3 right-3 bg-primary text-white rounded-full p-1">
                                                <CheckCircle2 className="h-3 w-3" />
                                            </div>
                                        )}
                                    </button>
                                </div>
                            </section>

                            {/* 4. Список товаров (Compact) */}
                            <section className="bg-background rounded-[32px] p-6 md:p-8 shadow-sm border border-border/50 space-y-6">
                                <h2 className="text-xl font-black">Состав заказа ({items.length})</h2>
                                <div className="space-y-4">
                                    {items.map((item, idx) => {
                                        const getSafeSrc = (src: string) => {
                                            if (!src || src.startsWith('http')) {
                                                return '/images/products/placeholder.jpg';
                                            }
                                            return src;
                                        };

                                        return (
                                            <div key={idx} className="flex gap-4 items-center p-3 rounded-2xl hover:bg-muted/30 transition-colors">
                                                <div className="relative h-16 w-16 rounded-xl overflow-hidden border shrink-0">
                                                    <Image 
                                                        src={getSafeSrc(item.image)} 
                                                        alt={item.name} 
                                                        fill 
                                                        className="object-cover"
                                                        onError={(e) => {
                                                            e.currentTarget.src = '/images/products/placeholder.jpg'
                                                        }}
                                                    />
                                                </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-bold text-sm truncate">{item.name}</h4>
                                                <p className="text-xs text-muted-foreground font-medium">
                                                    {item.quantity} x {item.isByWeight ? `${item.selectedWeight}г` : item.weight}
                                                </p>
                                            </div>
                                            <div className="text-right font-black text-sm whitespace-nowrap">
                                                {(calculateItemPrice(item) * item.quantity).toFixed(0)} ₸
                                            </div>
                                        </div>
                                    )
                                })}
                                </div>
                            </section>
                        </div>

                        {/* RIGHT COLUMN: Summary */}
                        <div className="lg:col-span-4 space-y-6">
                            <div className="bg-background rounded-[32px] shadow-2xl p-8 sticky top-28 border border-border/50">
                                <h3 className="text-2xl font-black mb-8 tracking-tight">Ваш чек</h3>

                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between items-center text-muted-foreground font-medium text-sm">
                                        <span>Сумма покупок</span>
                                        <span className="font-bold text-foreground">{cartTotal.toFixed(0)} ₸</span>
                                    </div>

                                    {appliedPromo && (
                                        <div className="flex justify-between items-center text-emerald-500 font-bold text-sm bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20">
                                            <div className="flex items-center gap-2">
                                                <Tag className="h-4 w-4" />
                                                <span>Промокод {appliedPromo.code}</span>
                                            </div>
                                            <span>-{discountAmount.toFixed(0)} ₸</span>
                                        </div>
                                    )}

                                    <div className="flex justify-between items-center text-muted-foreground font-medium text-sm">
                                        <span>Доставка</span>
                                        <span className={cn("font-bold", deliveryCost === 0 ? "text-primary" : "text-foreground")}>
                                            {deliveryCost === 0 ? "Бесплатно" : `${deliveryCost} ₸`}
                                        </span>
                                    </div>

                                    <div className="border-t border-dashed pt-6 mt-6">
                                        <div className="flex justify-between items-end mb-1">
                                            <span className="text-lg font-black uppercase tracking-widest text-muted-foreground">Итого</span>
                                            <span className="text-4xl font-black text-primary leading-none">{finalTotal.toFixed(0)} ₸</span>
                                        </div>
                                        {appliedPromo && (
                                            <div className="text-right text-xs text-muted-foreground/60 line-through font-bold">
                                                {(cartTotal + deliveryCost).toFixed(0)} ₸
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Promo Input */}
                                <div className="space-y-3 mb-8">
                                    <div className="relative">
                                        <Input
                                            placeholder="Промокод..."
                                            value={promoInput}
                                            onChange={(e) => setPromoInput(e.target.value)}
                                            className="h-12 rounded-xl pr-28 font-bold border-2 focus-visible:ring-primary/20"
                                        />
                                        <Button
                                            variant="ghost"
                                            onClick={handleApplyPromo}
                                            className="absolute right-1 top-1 h-10 rounded-lg font-black text-xs uppercase tracking-widest hover:bg-primary/10 hover:text-primary transition-all"
                                        >
                                            Применить
                                        </Button>
                                    </div>
                                    {promoError && <p className="text-[10px] text-red-500 font-black ml-1 uppercase transition-all">{promoError}</p>}
                                    {appliedPromo && <p className="text-[10px] text-emerald-500 font-black ml-1 uppercase">Промокод успешно применен!</p>}
                                </div>

                                <Button
                                    onClick={handleSubmitOrder}
                                    disabled={isSubmitting}
                                    className="w-full text-lg h-16 rounded-2xl shadow-xl shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all font-black"
                                >
                                    {isSubmitting ? (
                                        <div className="flex items-center gap-3">
                                            <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            <span>Оформляем...</span>
                                        </div>
                                    ) : (
                                        <>
                                            <CreditCard className="mr-2 h-6 w-6" /> 
                                            {paymentMethod === "balance" ? "Оплатить с баланса" : "Оплатить картой"}
                                        </>
                                    )}
                                </Button>

                                <div className="space-y-4 pt-8">
                                    <div className="flex items-center gap-4 text-xs font-black text-muted-foreground/80 uppercase tracking-tighter">
                                        <Truck className="h-5 w-5 text-primary shrink-0" />
                                        <span>Доставим к {selectedSlot.split(", ")[1]}</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-xs font-black text-muted-foreground/80 uppercase tracking-tighter">
                                        <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
                                        <span>Гарантия свежести и качества</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Welcome Promo Modal */}
            <Dialog.Root open={isPromoModalOpen} onOpenChange={setIsPromoModalOpen}>
                <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-300" />
                    <Dialog.Content
                        className="fixed left-[50%] top-[50%] z-[101] w-full max-w-md translate-x-[-50%] translate-y-[-50%] rounded-[40px] bg-card p-8 md:p-10 shadow-2xl animate-in zoom-in-95 duration-300 focus:outline-none"
                        onPointerDownOutside={(e) => e.preventDefault()}
                        onEscapeKeyDown={(e) => e.preventDefault()}
                    >
                        <div className="flex flex-col items-center text-center space-y-8">
                            {/* Decorative Icon */}
                            <div className="relative">
                                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                                <div className="relative w-24 h-24 bg-primary/10 rounded-[32px] flex items-center justify-center border-2 border-primary/20 rotate-6 shadow-xl">
                                    <Gift className="h-12 w-12 text-primary" strokeWidth={2.5} />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <Dialog.Title className="text-3xl font-black tracking-tight text-foreground">
                                    Добро пожаловать! 🎉
                                </Dialog.Title>
                                <Dialog.Description className="text-muted-foreground font-medium text-lg leading-relaxed">
                                    Зарегистрируйтесь и станьте нашим клиентом — получите скидку 44% на первую покупку!
                                </Dialog.Description>
                            </div>

                            {/* Promo Badge */}
                            <div className="bg-primary/5 border border-primary/20 rounded-2xl px-6 py-4 flex items-center gap-4 group">
                                <span className="text-5xl font-black text-primary tracking-tighter">−44%</span>
                                <div className="text-left">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-primary opacity-60 leading-none mb-1">Ваша выгода</p>
                                    <p className="text-sm font-bold text-foreground uppercase tracking-tight">Первый заказ</p>
                                </div>
                            </div>

                            <div className="w-full pt-4 space-y-4">
                                <Button
                                    className="w-full h-16 rounded-2xl text-lg font-black shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                                    onClick={() => router.push("/register")}
                                >
                                    регистрируйтесь и получите скидку
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full h-14 rounded-2xl font-bold text-muted-foreground hover:bg-muted border-none"
                                    onClick={closePromoModal}
                                >
                                    Продолжить без регистрации
                                </Button>
                                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">
                                    Скидка применяется автоматически при первом заказе
                                </p>
                            </div>
                        </div>
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>
        </div>
    )
}
