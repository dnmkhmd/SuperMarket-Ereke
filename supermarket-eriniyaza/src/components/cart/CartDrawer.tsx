"use client"

import * as React from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { useCart, CartItem } from "@/context/CartContext"
import { Button } from "@/components/ui/button"
import { X, Minus, Plus, Trash2, ShoppingBag, AlertCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"

export function CartDrawer() {
    const { isCartOpen, setIsCartOpen, items, updateQuantity, removeFromCart, cartTotal } = useCart()
    const [itemToRemove, setItemToRemove] = React.useState<CartItem | null>(null)
    const [isConfirmOpen, setIsConfirmOpen] = React.useState(false)

    const handleRemoveClick = (item: CartItem) => {
        setItemToRemove(item)
        setIsConfirmOpen(true)
    }

    const confirmRemove = () => {
        if (itemToRemove) {
            const cartItemId = `${itemToRemove.id}-${itemToRemove.selectedWeight || 'unit'}-${itemToRemove.hasBag ? 'bag' : 'nobag'}`
            removeFromCart(cartItemId)
            setIsConfirmOpen(false)
            setItemToRemove(null)
        }
    }

    const getItemPrice = (item: CartItem) => {
        let price = item.price;
        if (item.isByWeight && item.selectedWeight && item.pricePerKg) {
            price = (item.pricePerKg / 1000) * item.selectedWeight;
        }
        if (item.hasBag) {
            price += 20;
        }
        return price;
    }

    return (
        <>
            {/* Backdrop */}
            <div
                className={cn(
                    "fixed inset-0 bg-black/60 z-[9998] transition-all duration-300 ease-in-out",
                    isCartOpen ? "opacity-100 backdrop-blur-[2px]" : "opacity-0 pointer-events-none"
                )}
                onClick={() => setIsCartOpen(false)}
            />

            {/* Drawer */}
            <div
                className={cn(
                    "fixed top-0 right-0 h-full w-full sm:w-[450px] bg-background shadow-2xl z-[9999] transform transition-transform duration-500 ease-out flex flex-col pointer-events-auto dark:border-l dark:border-border/40",
                    isCartOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                {/* Header */}
                <div className="p-6 border-b flex items-center justify-between sticky top-0 bg-background z-10">
                    <div className="flex items-center gap-3">
                        <ShoppingBag className="h-6 w-6 text-primary" />
                        <div>
                            <h2 className="text-xl font-bold">Корзина</h2>
                            <p className="text-xs text-muted-foreground">{items.length} товаров в заказе</p>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full hover:bg-muted"
                        onClick={() => setIsCartOpen(false)}
                    >
                        <X className="h-6 w-6" />
                    </Button>
                </div>

                {/* Items List - Scrollable */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                            <div className="bg-muted w-20 h-20 rounded-full flex items-center justify-center">
                                <ShoppingBag className="h-10 w-10 text-muted-foreground" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">Ваша корзина пуста</h3>
                                <p className="text-sm text-muted-foreground max-w-[200px] mx-auto">Добавьте свежие продукты, чтобы начать заказ!</p>
                            </div>
                            <Button variant="outline" className="rounded-xl" onClick={() => setIsCartOpen(false)}>
                                Перейти к покупкам
                            </Button>
                        </div>
                    ) : (
                        items.map((item, index) => {
                            const cartItemId = `${item.id}-${item.selectedWeight || 'unit'}-${item.hasBag ? 'bag' : 'nobag'}`;
                            const itemPrice = getItemPrice(item);
                            
                            // Safe source check to prevent runtime crashes with external URLs
                            const getSafeSrc = (src: string) => {
                                if (!src || src.startsWith('http')) {
                                    return '/images/products/placeholder.jpg';
                                }
                                return src;
                            };

                            return (
                                <div key={`${cartItemId}-${index}`} className="flex gap-4 group">
                                    <div className="relative h-24 w-24 bg-muted rounded-2xl overflow-hidden flex-shrink-0 border shadow-sm group-hover:shadow-md transition-shadow dark:border-border/40">
                                        <Image
                                            src={getSafeSrc(item.image)}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                            sizes="96px"
                                            onError={(e) => {
                                                e.currentTarget.src = '/images/products/placeholder.jpg'
                                            }}
                                        />
                                    </div>
                                    <div className="flex-1 flex flex-col py-1">
                                        <div className="flex justify-between items-start">
                                            <div className="space-y-0.5">
                                                <h3 className="font-bold text-base line-clamp-1">{item.name}</h3>
                                                <div className="text-[11px] text-muted-foreground space-y-0.5">
                                                    <p>
                                                        {item.isByWeight ? `${item.selectedWeight}г • ${item.pricePerKg} ₸/кг` : `${item.weight} • ${item.price} ₸`}
                                                    </p>
                                                    {item.hasBag && (
                                                        <p className="text-primary font-medium">+ Пакет (20 ₸)</p>
                                                    )}
                                                </div>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 -mt-1 -mr-1 rounded-lg"
                                                onClick={() => handleRemoveClick(item)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                        <div className="flex items-center justify-between mt-auto">
                                            <div className="flex items-center gap-2 bg-muted/80 rounded-xl p-1 dark:bg-muted/40">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-7 w-7 rounded-lg hover:bg-background shadow-sm"
                                                    onClick={() => updateQuantity(cartItemId, item.quantity - 1)}
                                                >
                                                    <Minus className="h-3.5 w-3.5" />
                                                </Button>
                                                <span className="text-sm w-6 text-center font-bold">{item.quantity}</span>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-7 w-7 rounded-lg hover:bg-background shadow-sm"
                                                    onClick={() => updateQuantity(cartItemId, item.quantity + 1)}
                                                >
                                                    <Plus className="h-3.5 w-3.5" />
                                                </Button>
                                            </div>
                                            <span className="font-black text-lg text-primary">{(itemPrice * item.quantity).toFixed(0)} ₸</span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Footer - Fixed */}
                {items.length > 0 && (
                    <div className="p-6 border-t bg-muted/30 backdrop-blur-sm space-y-4 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)]">
                        {/* Minimum Order Warning */}
                        {cartTotal < 1500 && (
                            <div className="bg-warning/10 border border-warning/20 rounded-2xl p-4 mb-2 animate-in slide-in-from-bottom-2 duration-300">
                                <div className="flex items-start gap-3 mb-3">
                                    <AlertCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                                    <div className="space-y-1">
                                        <p className="text-sm font-black text-amber-700 dark:text-amber-400">
                                            Минимальная сумма заказа 1500 ₸
                                        </p>
                                        <p className="text-xs font-bold text-amber-600/80 dark:text-amber-500/80">
                                            Добавьте товаров ещё на <span className="underline decoration-2 underline-offset-2">{(1500 - cartTotal).toFixed(0)} ₸</span>
                                        </p>
                                    </div>
                                </div>
                                <div className="h-2 w-full bg-amber-500/10 rounded-full overflow-hidden border border-amber-500/20">
                                    <div 
                                        className="h-full bg-amber-500 transition-all duration-700 ease-out" 
                                        style={{ width: `${(cartTotal / 1500) * 100}%` }}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-muted-foreground font-bold uppercase tracking-wider text-[10px]">Промежуточный итог</span>
                                <span className="font-black">{cartTotal.toFixed(0)} ₸</span>
                            </div>
                            <div className="flex justify-between items-center pt-2">
                                <span className="text-xl font-black tracking-tight">Итого к оплате</span>
                                <div className="text-right">
                                    <span className="text-3xl font-black text-primary block leading-none">{cartTotal.toFixed(0)} ₸</span>
                                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-tighter mt-1">Доставка от 0 ₸</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 pt-2">
                            <Button 
                                className={cn(
                                    "w-full text-lg h-16 rounded-2xl shadow-xl transition-all font-black",
                                    cartTotal < 1500 
                                        ? "bg-muted text-muted-foreground cursor-not-allowed shadow-none" 
                                        : "shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98]"
                                )} 
                                size="lg" 
                                asChild={cartTotal >= 1500}
                                disabled={cartTotal < 1500}
                            >
                                {cartTotal >= 1500 ? (
                                    <Link href="/checkout" onClick={() => setIsCartOpen(false)}>
                                        Оформить заказ
                                    </Link>
                                ) : (
                                    <span>Минимум 1500 ₸</span>
                                )}
                            </Button>
                            <Button variant="ghost" className="w-full h-12 rounded-2xl font-bold hover:bg-muted" onClick={() => setIsCartOpen(false)}>
                                Продолжить покупки
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            {/* Delete Confirmation Modal */}
            <Dialog.Root open={isConfirmOpen} onOpenChange={setIsConfirmOpen}>
                <Dialog.Portal>
                    <Dialog.Overlay className="fixed inset-0 z-[10000] bg-black/50 backdrop-blur-sm animate-in fade-in duration-200" />
                    <Dialog.Content className="fixed left-[50%] top-[50%] z-[10001] w-[90%] max-w-sm translate-x-[-50%] translate-y-[-50%] rounded-2xl bg-card p-6 shadow-2xl animate-in zoom-in-95 duration-200 focus:outline-none">
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center text-destructive">
                                <AlertCircle className="h-6 w-6" />
                            </div>
                            <Dialog.Title className="text-lg font-bold text-foreground">
                                Удалить товар?
                            </Dialog.Title>
                            <Dialog.Description className="text-sm text-muted-foreground">
                                Вы действительно хотите удалить <span className="font-semibold text-foreground">{itemToRemove?.name}</span> ({itemToRemove?.isByWeight ? `${itemToRemove.selectedWeight}г` : `${itemToRemove?.quantity} шт. `}) из корзины?
                            </Dialog.Description>
                            
                            <div className="grid grid-cols-2 gap-3 w-full pt-2">
                                <Button variant="outline" className="rounded-xl h-11" onClick={() => setIsConfirmOpen(false)}>
                                    Отмена
                                </Button>
                                <Button variant="destructive" className="rounded-xl h-11 font-bold" onClick={confirmRemove}>
                                    Да, удалить
                                </Button>
                            </div>
                        </div>
                    </Dialog.Content>
                </Dialog.Portal>
            </Dialog.Root>
        </>
    )
}
