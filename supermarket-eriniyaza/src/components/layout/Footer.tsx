import Link from "next/link"
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
    return (
        <footer className="bg-muted py-16 text-muted-foreground dark:bg-muted/10 border-t dark:border-border/20">
            <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="space-y-6">
                    <h3 className="text-2xl font-black text-foreground tracking-tighter">ERNIYAZ</h3>
                    <p className="text-sm leading-relaxed font-medium">
                        Свежесть и качество с доставкой до вашей двери. Мы работаем напрямую с местными фермерами, чтобы обеспечить лучшее для вашей семьи.
                    </p>
                    <div className="flex gap-4">
                        <Link href="#" className="hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></Link>
                        <Link href="#" className="hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></Link>
                        <Link href="#" className="hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></Link>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold text-foreground mb-6 uppercase text-xs tracking-widest">Категории</h4>
                    <ul className="space-y-3 text-sm font-medium">
                        <li><Link href="#vegetables" className="hover:text-primary transition-colors">Овощи</Link></li>
                        <li><Link href="#fruits" className="hover:text-primary transition-colors">Фрукты</Link></li>
                        <li><Link href="#meat" className="hover:text-primary transition-colors">Мясо и птица</Link></li>
                        <li><Link href="#dairy" className="hover:text-primary transition-colors">Молочные продукты</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-foreground mb-6 uppercase text-xs tracking-widest">Поддержка</h4>
                    <ul className="space-y-3 text-sm font-medium">
                        <li><Link href="#" className="hover:text-primary transition-colors">Центр помощи</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">Доставка</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">Возврат товара</Link></li>
                        <li><Link href="#" className="hover:text-primary transition-colors">Контакты</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-foreground mb-6 uppercase text-xs tracking-widest">Контакты</h4>
                    <ul className="space-y-4 text-sm font-medium">
                        <li className="flex items-center gap-3">
                            <MapPin className="h-4 w-4 text-primary" />
                            <span>г. Алматы, ул. Абая 10</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone className="h-4 w-4 text-primary" />
                            <span>+7 (777) 123-45-67</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail className="h-4 w-4 text-primary" />
                            <span>info@erniyaz.kz</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="container mx-auto px-4 md:px-6 pt-12 mt-12 border-t border-border/50 dark:border-border/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
                <p>© 2026 СУПЕРМАРКЕТ ERNIYAZ. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</p>
                <div className="flex gap-6">
                    <Link href="#" className="hover:text-primary transition-colors">ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ</Link>
                    <Link href="#" className="hover:text-primary transition-colors">УСЛОВИЯ ИСПОЛЬЗОВАНИЯ</Link>
                </div>
            </div>
        </footer>
    )
}
