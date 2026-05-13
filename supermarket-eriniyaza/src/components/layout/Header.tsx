"use client"

import Link from "next/link"
import { Search, ShoppingBag, Menu, X, Heart, User, LogOut, Package, ArrowRight, Settings, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import { useCart } from "@/context/CartContext"
import { categories } from "@/lib/data"
import { ThemeToggle } from "@/components/layout/ThemeToggle"
import { useSearch } from "@/context/SearchContext"
import { useFavorites } from "@/context/FavoritesContext"
import { useAuth } from "@/context/AuthContext"
import { SearchResults } from "@/components/search/SearchResults"

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
    const { cartCount, toggleCart } = useCart()
    const { query, setQuery, isSearching } = useSearch()
    const { favorites } = useFavorites()
    const { user, logout } = useAuth()
    const searchRef = useRef<HTMLDivElement>(null)
    const userMenuRef = useRef<HTMLDivElement>(null)

    const desktopCategories = categories.filter(c => c.id !== 'all').slice(0, 6)

    const scrollToCategory = (id: string) => {
        setIsMenuOpen(false);
        const element = document.getElementById(id);
        if (element) {
            const headerOffset = 140; 
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        }
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setQuery("");
            }
            if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
                setIsUserMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [setQuery]);

    // Get initials for avatar
    const getUserInitials = (name: string) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    }

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 dark:border-border/40 transition-colors">
            <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 shrink-0 group">
                    <span className="text-xl font-black tracking-tighter text-primary group-hover:scale-105 transition-transform">ERNIYAZ</span>
                </Link>

                {/* Desktop Navigation & Search */}
                <div className="hidden lg:flex items-center gap-8 flex-1 justify-center">
                    <nav className="flex gap-6 text-sm font-bold text-muted-foreground shrink-0">
                        {desktopCategories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => scrollToCategory(category.id)}
                                className="hover:text-primary transition-colors cursor-pointer"
                            >
                                {category.name}
                            </button>
                        ))}
                    </nav>
                    <div className="relative w-full max-w-[300px]" ref={searchRef}>
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Поиск товаров..."
                            className="w-full bg-muted/50 pl-10 rounded-xl border-none focus-visible:ring-2 focus-visible:ring-primary/20 h-10 transition-all focus:bg-muted"
                        />
                        <SearchResults onClose={() => setQuery("")} />
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 sm:gap-2">
                    <ThemeToggle />
                    
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="relative rounded-xl hover:bg-muted transition-colors h-10 w-10 hidden sm:flex" 
                        asChild
                    >
                        <Link href="/favorites" aria-label="Перейти в избранное">
                            <Heart className={cn("h-5 w-5", favorites.length > 0 && "fill-red-500 text-red-500")} />
                            {favorites.length > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-black text-white shadow-lg animate-in zoom-in duration-300">
                                    {favorites.length}
                                </span>
                            )}
                        </Link>
                    </Button>

                    {/* Balance Display (Desktop) */}
                    {user && (
                        <Link 
                            href="/settings"
                            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-muted transition-all active:scale-95 group"
                        >
                            <Wallet className={cn("h-4 w-4", user.balance > 0 ? "text-primary/70" : "text-muted-foreground/50")} />
                            <span className={cn(
                                "text-sm font-black tracking-tight",
                                user.balance > 0 ? "text-primary" : "text-muted-foreground"
                            )}>
                                {user.balance.toLocaleString()} ₸
                            </span>
                        </Link>
                    )}

                    {/* User Profile / Login */}
                    <div className="relative" ref={userMenuRef}>
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className="rounded-xl hover:bg-muted transition-colors h-10 w-10 hidden sm:flex overflow-hidden border" 
                            onClick={() => {
                                if (user) {
                                    setIsUserMenuOpen(!isUserMenuOpen)
                                } else {
                                    window.location.href = "/login"
                                }
                            }}
                        >
                            {user ? (
                                <div className="w-full h-full bg-primary/10 text-primary font-black text-xs flex items-center justify-center">
                                    {getUserInitials(user.name)}
                                </div>
                            ) : (
                                <User className="h-5 w-5" />
                            )}
                        </Button>

                        {/* User Dropdown */}
                        {isUserMenuOpen && user && (
                            <div className="absolute right-0 mt-2 w-56 bg-background border rounded-2xl shadow-2xl p-2 animate-in fade-in zoom-in-95 duration-200 z-[60]">
                                <div className="px-3 py-4 border-b border-dashed mb-1">
                                    <p className="text-xs font-black text-muted-foreground uppercase tracking-widest leading-none mb-1">Привет,</p>
                                    <p className="font-bold truncate text-sm">{user.name}</p>
                                </div>
                                <div className="space-y-1">
                                    <Button variant="ghost" className="w-full justify-start rounded-xl font-bold gap-3 h-11" asChild onClick={() => setIsUserMenuOpen(false)}>
                                        <Link href="/settings">
                                            <Settings className="h-4 w-4 text-primary" />
                                            Настройки
                                        </Link>
                                    </Button>
                                    <Button variant="ghost" className="w-full justify-start rounded-xl font-bold gap-3 h-11" asChild onClick={() => setIsUserMenuOpen(false)}>
                                        <Link href="/orders">
                                            <Package className="h-4 w-4 text-primary" />
                                            Мои заказы
                                        </Link>
                                    </Button>
                                    <div className="px-2 py-1">
                                        <div className="h-px bg-muted" />
                                    </div>
                                    <Button 
                                        variant="ghost" 
                                        className="w-full justify-start rounded-xl font-bold gap-3 h-11 text-red-500 hover:text-red-600 hover:bg-red-50" 
                                        onClick={() => {
                                            logout()
                                            setIsUserMenuOpen(false)
                                        }}
                                    >
                                        <LogOut className="h-4 w-4" />
                                        Выйти
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>
                    
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="relative rounded-xl hover:bg-muted transition-colors h-10 w-10" 
                        aria-label="Открыть корзину" 
                        onClick={toggleCart}
                    >
                        <ShoppingBag className="h-5 w-5" />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-black text-primary-foreground shadow-lg shadow-primary/20 animate-in zoom-in duration-300">
                                {cartCount}
                            </span>
                        )}
                    </Button>

                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="lg:hidden rounded-xl hover:bg-muted h-10 w-10" 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </Button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="lg:hidden border-t p-4 space-y-4 bg-background max-h-[80vh] overflow-y-auto animate-in slide-in-from-top-4 duration-300">
                    
                    {/* User Mobile Section */}
                    {user ? (
                        <div className="bg-muted/30 p-4 rounded-2xl space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center text-primary font-black text-xs">
                                        {getUserInitials(user.name)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm leading-none mb-1">{user.name}</p>
                                        <p className="text-[10px] uppercase font-black text-muted-foreground tracking-widest">{user.email}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className={cn(
                                        "text-sm font-black tracking-tight",
                                        user.balance > 0 ? "text-primary" : "text-muted-foreground"
                                    )}>
                                        {user.balance.toLocaleString()} ₸
                                    </p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <Button size="sm" variant="outline" className="rounded-xl h-10 font-bold text-xs gap-2" asChild onClick={() => setIsMenuOpen(false)}>
                                    <Link href="/settings"><Settings className="h-3.5 w-3.5" /> Настройки</Link>
                                </Button>
                                <Button size="sm" variant="outline" className="rounded-xl h-10 font-bold text-xs gap-2" asChild onClick={() => setIsMenuOpen(false)}>
                                    <Link href="/orders"><Package className="h-3.5 w-3.5" /> Заказы</Link>
                                </Button>
                                <Button size="sm" variant="ghost" className="col-span-2 rounded-xl h-10 font-bold text-xs text-red-500 gap-2" onClick={logout}>
                                    <LogOut className="h-3.5 w-3.5" /> Выйти
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <Button className="w-full h-12 rounded-xl font-bold text-sm shadow-xl shadow-primary/10 gap-2" asChild onClick={() => setIsMenuOpen(false)}>
                            <Link href="/login">Войти в аккаунт <ArrowRight className="h-4 w-4" /></Link>
                        </Button>
                    )}

                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Поиск продуктов..."
                            className="w-full bg-muted pl-10 rounded-xl border-none h-11 shadow-inner"
                        />
                        <SearchResults onClose={() => {
                            setQuery("")
                            setIsMenuOpen(false)
                        }} />
                    </div>
                    <nav className="flex flex-col gap-1">
                        <Link href="/favorites" className="flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-muted transition-colors font-bold text-muted-foreground hover:text-primary">
                            <Heart className={cn("h-5 w-5", favorites.length > 0 && "fill-red-500 text-red-500")} />
                            <span>Избранное</span>
                            {favorites.length > 0 && <span className="ml-auto bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full">{favorites.length}</span>}
                        </Link>
                        <div className="border-t my-2" />
                        {categories.filter(c => c.id !== 'all').map((category) => (
                            <button
                                key={category.id}
                                className="text-left py-3 px-4 rounded-xl hover:bg-muted transition-colors font-bold text-muted-foreground hover:text-primary"
                                onClick={() => scrollToCategory(category.id)}
                            >
                                {category.name}
                            </button>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    )
}
