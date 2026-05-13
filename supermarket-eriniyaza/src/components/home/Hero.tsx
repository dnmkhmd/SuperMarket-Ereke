import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Leaf } from "lucide-react"

export function Hero() {
    return (
        <section className="relative overflow-hidden bg-muted/40 py-24 sm:py-32 dark:bg-muted/10">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-5 dark:opacity-10"></div>
            <div className="container relative z-10 mx-auto px-4 md:px-6 text-center animate-in fade-in zoom-in duration-1000">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-6 border border-primary/20">
                    <Leaf className="h-3 w-3" />
                    <span>Свежесть и качество каждый день</span>
                </div>
                <h1 className="text-4xl font-black tracking-tight text-foreground sm:text-7xl max-w-4xl mx-auto mb-8 leading-[1.1]">
                    Супермаркет <span className="text-primary italic">Erniyaz</span>: <br /> 
                    всё лучшее для вашего стола
                </h1>
                <p className="mx-auto max-w-2xl text-lg text-muted-foreground mb-12 font-medium">
                    Откройте для себя широкий выбор органических продуктов, фермерского мяса и свежей выпечки с доставкой прямо к вашему порогу.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Button size="lg" className="rounded-2xl px-10 h-14 font-bold text-lg shadow-xl shadow-primary/20" asChild>
                        <Link href="#navigation-anchor">
                            Начать покупки <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                    <Button variant="outline" size="lg" className="rounded-2xl px-10 h-14 font-bold text-lg border-2" asChild>
                        <Link href="#navigation-anchor">Категории</Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
