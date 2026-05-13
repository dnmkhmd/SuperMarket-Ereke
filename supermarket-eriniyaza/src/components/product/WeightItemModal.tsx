"use client"

import * as React from "react"
import * as Dialog from "@radix-ui/react-dialog"
import * as Checkbox from "@radix-ui/react-checkbox"
import * as Slider from "@radix-ui/react-slider"
import { X, Check } from "lucide-react"
import { Product } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { calculateItemPrice, BAG_PRICE } from "@/lib/price-utils"

interface WeightItemModalProps {
    product: Product;
    isOpen: boolean;
    onClose: () => void;
    onAdd: (weight: number, hasBag: boolean) => void;
}

export function WeightItemModal({ product, isOpen, onClose, onAdd }: WeightItemModalProps) {
    const [weight, setWeight] = React.useState(500)
    const [hasBag, setHasBag] = React.useState(false)

    const handleAdd = () => {
        onAdd(weight, hasBag)
        onClose()
    }

    // Using centralized utility to calculate dynamic price
    const totalPrice = calculateItemPrice({
        ...product,
        selectedWeight: weight,
        hasBag: hasBag
    })

    return (
        <Dialog.Root open={isOpen} onOpenChange={onClose}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity animate-in fade-in duration-200" />
                <Dialog.Content className="fixed left-[50%] top-[50%] z-50 w-full max-w-md translate-x-[-50%] translate-y-[-50%] rounded-12xl bg-card p-6 shadow-2xl animate-in zoom-in-95 duration-200 focus:outline-none">
                    <div className="flex items-center justify-between mb-6">
                        <Dialog.Title className="text-xl font-bold text-foreground">
                            Выберите вес для {product.name}
                        </Dialog.Title>
                        <Dialog.Close asChild>
                            <button className="rounded-full p-1 hover:bg-muted transition-colors text-muted-foreground outline-none">
                                <X className="h-5 w-5" />
                            </button>
                        </Dialog.Close>
                    </div>

                    <div className="space-y-8">
                        {/* Выбор веса */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-end">
                                <label className="text-sm font-medium text-muted-foreground">Укажите вес (гр)</label>
                                <span className="text-2xl font-bold text-primary">{weight} г</span>
                            </div>
                            <Slider.Root
                                className="relative flex items-center select-none touch-none w-full h-5"
                                defaultValue={[500]}
                                max={5000}
                                min={100}
                                step={50}
                                onValueChange={(vals) => setWeight(vals[0])}
                            >
                                <Slider.Track className="bg-muted relative grow rounded-full h-[6px]">
                                    <Slider.Range className="absolute bg-primary rounded-full h-full" />
                                </Slider.Track>
                                <Slider.Thumb className="block w-5 h-5 bg-background border-2 border-primary shadow-md rounded-full hover:scale-110 focus:outline-none transition-transform cursor-pointer" />
                            </Slider.Root>
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>100 г</span>
                                <span>5 кг</span>
                            </div>
                        </div>

                        {/* Опция с пакетом */}
                        <div className="flex items-center space-x-3 p-4 rounded-xl bg-muted/30 border border-border/50">
                            <Checkbox.Root
                                className="flex h-6 w-6 items-center justify-center rounded-md border-2 border-primary bg-background shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-colors"
                                id="bag-option"
                                checked={hasBag}
                                onCheckedChange={(checked) => setHasBag(checked === true)}
                            >
                                <Checkbox.Indicator className="text-primary animate-in zoom-in-50">
                                    <Check className="h-4 w-4" strokeWidth={3} />
                                </Checkbox.Indicator>
                            </Checkbox.Root>
                            <label className="text-sm font-medium leading-none cursor-pointer select-none grow" htmlFor="bag-option">
                                Отдельный пакет <span className="text-muted-foreground">(+{BAG_PRICE} ₸)</span>
                            </label>
                        </div>

                        {/* Итог и действия */}
                        <div className="pt-4 border-t border-border space-y-4">
                            <div className="flex justify-between items-baseline">
                                <span className="text-muted-foreground">Итоговая стоимость:</span>
                                <span className="text-2xl font-black text-foreground">{totalPrice.toFixed(0)} ₸</span>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <Button variant="outline" className="rounded-xl h-12" onClick={onClose}>
                                    Отмена
                                </Button>
                                <Button className="rounded-xl h-12 font-bold shadow-lg shadow-primary/20" onClick={handleAdd}>
                                    Добавить
                                </Button>
                            </div>
                        </div>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
