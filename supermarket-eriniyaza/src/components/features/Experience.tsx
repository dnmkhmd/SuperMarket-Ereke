import { Truck, ShieldCheck, Leaf } from "lucide-react"

const features = [
    {
        name: "Сверхбыстрая доставка",
        description: "Получите продукты прямо к порогу в течение 2 часов. Мы ценим ваше время.",
        icon: Truck,
    },
    {
        name: "Строгий контроль качества",
        description: "Каждый товар отбирается вручную и проверяется на свежесть перед отправкой.",
        icon: ShieldCheck,
    },
    {
        name: "Прямые поставки с ферм",
        description: "Мы работаем напрямую с местными фермерами, чтобы предложить вам лучшие продукты по выгодным ценам.",
        icon: Leaf,
    },
]

export function Experience() {
    return (
        <section className="py-24 bg-muted/50 dark:bg-muted/10">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature) => (
                        <div key={feature.name} className="flex flex-col items-center text-center p-8 bg-background rounded-2xl shadow-sm border border-border/50 dark:border-border/20 transition-all hover:shadow-xl hover:translate-y-[-4px]">
                            <div className="mb-6 p-4 bg-primary/10 rounded-2xl text-primary transform rotate-3 hover:rotate-0 transition-transform">
                                <feature.icon className="h-10 w-10" />
                            </div>
                            <h3 className="text-xl font-bold mb-4">{feature.name}</h3>
                            <p className="text-muted-foreground leading-relaxed font-medium">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
