"use client"

import React, { useState } from "react"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import * as Dialog from "@radix-ui/react-dialog"
import { User, Mail, LogOut, Wallet, CreditCard, ChevronRight, Plus, CheckCircle2, X, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export default function SettingsPage() {
    const { user, logout, topUp, updateProfile } = useAuth()
    const [isTopUpOpen, setIsTopUpOpen] = useState(false)
    const [isEditOpen, setIsEditOpen] = useState(false)
    const [topUpAmount, setTopUpAmount] = useState("")
    const [editName, setEditName] = useState(user?.name || "")
    const [editEmail, setEditEmail] = useState(user?.email || "")
    const [selectedBank, setSelectedBank] = useState<string | null>(null)
    const [isSuccess, setIsSuccess] = useState(false)
    const [isEditSuccess, setIsEditSuccess] = useState(false)

    if (!user) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-4">
                <h2 className="text-2xl font-bold mb-4">Войдите, чтобы просмотреть настройки</h2>
                <Button asChild>
                    <Link href="/login">Войти в аккаунт</Link>
                </Button>
            </div>
        )
    }

    const getUserInitials = (name: string) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    }

    const handleTopUp = () => {
        const amount = parseInt(topUpAmount)
        if (isNaN(amount) || amount < 100) return
        
        topUp(amount)
        setIsSuccess(true)
        setTimeout(() => {
            setIsSuccess(false)
            setIsTopUpOpen(false)
            setTopUpAmount("")
            setSelectedBank(null)
        }, 2000)
    }

    const handleUpdateProfile = async () => {
        if (!editName.trim() || !editEmail.trim()) return
        
        const result = await updateProfile(editName, editEmail)
        if (result.success) {
            setIsEditSuccess(true)
            setTimeout(() => {
                setIsEditSuccess(false)
                setIsEditOpen(false)
            }, 1500)
        }
    }

    const banks = [
        { id: "kaspi", name: "Kaspi Bank", color: "#EF1B23", logo: "Kaspi.kz" },
        { id: "halyk", name: "Halyk Bank", color: "#00A84F", logo: "H" },
        { id: "visa", name: "Visa", color: "#1A1F71", logo: "VISA" }
    ]

    return (
        <div className="min-h-screen bg-muted/30 dark:bg-muted/5 pb-20">
            <div className="container mx-auto px-4 py-8 md:py-12">
                <div className="max-w-5xl mx-auto">
                    
                    <div className="flex items-center gap-6 mb-10">
                        <Button variant="ghost" size="icon" className="rounded-2xl border bg-background shadow-sm" asChild>
                            <Link href="/">
                                <ArrowLeft className="h-6 w-6" />
                            </Link>
                        </Button>
                        <h1 className="text-4xl font-black tracking-tight">Настройки</h1>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        
                        {/* LEFT: Profile Info */}
                        <div className="lg:col-span-5 space-y-6">
                            <div className="bg-background rounded-[40px] p-8 md:p-10 shadow-sm border border-border/50">
                                <div className="flex flex-col items-center text-center space-y-6">
                                    <div className="relative group">
                                        <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full scale-110 group-hover:scale-125 transition-transform" />
                                        <div className="relative w-32 h-32 bg-primary/10 border-4 border-background rounded-[48px] flex items-center justify-center text-primary text-4xl font-black shadow-xl">
                                            {getUserInitials(user.name)}
                                        </div>
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black">{user.name}</h2>
                                        <p className="text-muted-foreground font-medium">{user.email}</p>
                                    </div>
                                    <div className="w-full pt-4 space-y-3">
                                        <Button 
                                            variant="outline" 
                                            className="w-full h-12 rounded-xl font-bold justify-between px-6 border-muted-foreground/10 hover:bg-muted transition-all group"
                                            onClick={() => {
                                                setEditName(user.name)
                                                setEditEmail(user.email)
                                                setIsEditOpen(true)
                                            }}
                                        >
                                            <span>Редактировать профиль</span>
                                            <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                        <Button 
                                            variant="ghost" 
                                            className="w-full h-12 rounded-xl font-bold text-red-500 hover:text-red-600 hover:bg-red-50 justify-start px-6 gap-3"
                                            onClick={logout}
                                        >
                                            <LogOut className="h-4 w-4" />
                                            Выйти из аккаунта
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-background rounded-[32px] p-6 shadow-sm border border-border/50 space-y-4">
                                <h3 className="font-bold text-sm text-muted-foreground flex items-center gap-2 uppercase tracking-widest px-2">
                                    <Mail className="h-3 w-3" /> Уведомления
                                </h3>
                                <div className="space-y-4 px-2 pt-2">
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold text-sm">Скидки и акции</span>
                                        <div className="w-10 h-6 bg-primary rounded-full relative shadow-inner">
                                            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between opacity-50">
                                        <span className="font-bold text-sm">Статус заказа</span>
                                        <div className="w-10 h-6 bg-muted rounded-full relative shadow-inner">
                                            <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: Balance */}
                        <div className="lg:col-span-7 space-y-8">
                            <div className="bg-background rounded-[40px] p-8 md:p-12 shadow-2xl border border-border/50 relative overflow-hidden group">
                                {/* Decorative BG */}
                                <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
                                
                                <div className="relative space-y-10">
                                    <div className="flex items-center justify-between">
                                        <div className="bg-primary/10 p-4 rounded-[24px] text-primary">
                                            <Wallet className="h-8 w-8" />
                                        </div>
                                        <span className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground/60">Мой кошелек</span>
                                    </div>

                                    <div className="space-y-2">
                                        <p className="text-sm font-bold text-muted-foreground">Текущий баланс</p>
                                        <h2 className="text-6xl font-black text-foreground tracking-tighter">
                                            {user.balance.toLocaleString()} <span className="text-primary tracking-normal">₸</span>
                                        </h2>
                                    </div>

                                    <Button 
                                        className="h-16 w-full rounded-[24px] text-lg font-black shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all gap-3"
                                        onClick={() => setIsTopUpOpen(true)}
                                    >
                                        <Plus className="h-6 w-6" strokeWidth={3} />
                                        Пополнить баланс
                                    </Button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Link 
                                    href="/orders"
                                    className="bg-card hover:bg-muted/50 border border-border/50 p-6 rounded-[28px] transition-all flex flex-col gap-4 group"
                                >
                                    <div className="bg-muted p-3 w-fit rounded-2xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                        <CreditCard className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-black">История транзакций</h4>
                                        <p className="text-xs text-muted-foreground font-medium mt-1">Отслеживайте свои расходы</p>
                                    </div>
                                </Link>
                                <div 
                                    className="bg-card border border-border/50 p-6 rounded-[28px] flex flex-col gap-4 opacity-50 cursor-not-allowed"
                                >
                                    <div className="bg-muted p-3 w-fit rounded-2xl">
                                        <CheckCircle2 className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-black">Безопасность</h4>
                                        <p className="text-xs text-muted-foreground font-medium mt-1">Настройки доступа и PIN</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Edit Profile Modal */}
            <Dialog.Root open={isEditOpen} onOpenChange={setIsEditOpen}>
                <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" />
                    <Dialog.Content className="fixed left-[50%] top-[50%] z-[101] w-full max-w-md translate-x-[-50%] translate-y-[-50%] rounded-[40px] bg-card p-10 shadow-2xl animate-in zoom-in-95 duration-300 focus:outline-none overflow-hidden">
                        
                        {isEditSuccess ? (
                            <div className="flex flex-col items-center text-center space-y-6 py-6 animate-in zoom-in duration-300">
                                <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center shadow-xl shadow-emerald-500/20">
                                    <CheckCircle2 className="h-10 w-10 text-white" strokeWidth={3} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black mb-2">Обновлено!</h3>
                                    <p className="text-muted-foreground font-bold">Данные профиля успешно изменены</p>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-8">
                                <div className="flex items-center justify-between">
                                    <Dialog.Title className="text-2xl font-black">Редактирование</Dialog.Title>
                                    <button onClick={() => setIsEditOpen(false)} className="p-2 hover:bg-muted rounded-full transition-colors">
                                        <X className="h-6 w-6" />
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Имя</label>
                                        <Input 
                                            value={editName}
                                            onChange={(e) => setEditName(e.target.value)}
                                            placeholder="Ваше имя"
                                            className="h-14 rounded-2xl font-bold px-6 bg-muted/30 border-none focus-visible:ring-primary/20"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Email</label>
                                        <Input 
                                            value={editEmail}
                                            onChange={(e) => setEditEmail(e.target.value)}
                                            placeholder="your@email.com"
                                            className="h-14 rounded-2xl font-bold px-6 bg-muted/30 border-none focus-visible:ring-primary/20"
                                        />
                                    </div>
                                </div>

                                <Button 
                                    className="w-full h-16 rounded-2xl text-lg font-black shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                                    onClick={handleUpdateProfile}
                                    disabled={!editName || !editEmail}
                                >
                                    Сохранить изменения
                                </Button>
                            </div>
                        )}
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>

            {/* Top-up Modal */}
            <Dialog.Root open={isTopUpOpen} onOpenChange={setIsTopUpOpen}>
                <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" />
                    <Dialog.Content className="fixed left-[50%] top-[50%] z-[101] w-full max-w-lg translate-x-[-50%] translate-y-[-50%] rounded-[40px] bg-card p-10 shadow-2xl animate-in zoom-in-95 duration-300 focus:outline-none overflow-hidden">
                        
                        {isSuccess ? (
                            <div className="flex flex-col items-center text-center space-y-6 py-10 animate-in zoom-in duration-300">
                                <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center shadow-xl shadow-emerald-500/20">
                                    <CheckCircle2 className="h-12 w-12 text-white" strokeWidth={3} />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-black mb-2">Готово!</h3>
                                    <p className="text-muted-foreground font-bold">Баланс пополнен на {parseInt(topUpAmount).toLocaleString()} ₸</p>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-8">
                                <div className="flex items-center justify-between">
                                    <Dialog.Title className="text-2xl font-black">Пополнение баланса</Dialog.Title>
                                    <button onClick={() => setIsTopUpOpen(false)} className="p-2 hover:bg-muted rounded-full transition-colors">
                                        <X className="h-6 w-6" />
                                    </button>
                                </div>

                                {/* Amount Input */}
                                <div className="space-y-4">
                                    <div className="relative">
                                        <Input 
                                            type="number"
                                            value={topUpAmount}
                                            onChange={(e) => setTopUpAmount(e.target.value)}
                                            placeholder="Введите сумму"
                                            className="h-16 rounded-2xl text-2xl font-black px-6 bg-muted/30 border-none focus-visible:ring-primary/20"
                                        />
                                        <span className="absolute right-6 top-1/2 -translate-y-1/2 text-xl font-black text-muted-foreground">₸</span>
                                    </div>
                                    <div className="grid grid-cols-4 gap-2">
                                        {[500, 1000, 2000, 5000].map(amt => (
                                            <button
                                                key={amt}
                                                onClick={() => setTopUpAmount(amt.toString())}
                                                className="h-12 rounded-xl border-2 border-border font-bold text-xs hover:border-primary hover:bg-primary/5 transition-all active:scale-95"
                                            >
                                                +{amt}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Bank Selector */}
                                <div className="space-y-4">
                                    <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Способ оплаты</p>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        {banks.map(bank => (
                                            <button
                                                key={bank.id}
                                                onClick={() => setSelectedBank(bank.id)}
                                                className={cn(
                                                    "p-4 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all active:scale-95",
                                                    selectedBank === bank.id 
                                                        ? "border-primary bg-primary/5 shadow-md scale-[1.02]" 
                                                        : "border-border hover:border-primary/20"
                                                )}
                                            >
                                                <div 
                                                    className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md animate-in fade-in"
                                                    style={{ backgroundColor: bank.color }}
                                                >
                                                    <span className={cn(
                                                        "font-black text-white leading-none",
                                                        bank.id === "visa" ? "italic text-xs" : bank.id === "kaspi" ? "text-[8px] px-1 text-center" : "text-xl"
                                                    )}>
                                                        {bank.logo}
                                                    </span>
                                                </div>
                                                <span className="text-[10px] font-black uppercase tracking-tighter truncate max-w-full">
                                                    {bank.name}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <Button 
                                    className="w-full h-16 rounded-2xl text-lg font-black shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                                    onClick={handleTopUp}
                                    disabled={!topUpAmount || !selectedBank || parseInt(topUpAmount) < 100}
                                >
                                    Пополнить
                                </Button>
                                <p className="text-[10px] text-center font-bold text-muted-foreground px-4 leading-relaxed">
                                    Нажимая кнопку, вы подтверждаете согласие с условиями проведения платежей. Симуляция не списывает реальные средства.
                                </p>
                            </div>
                        )}
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>
        </div>
    )
}
