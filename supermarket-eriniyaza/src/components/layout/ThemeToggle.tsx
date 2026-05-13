"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/providers/ThemeProvider"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
    const { theme, toggleTheme } = useTheme()
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return <div className="h-10 w-10" />

    return (
        <Button
            variant="ghost"
            size="icon"
            className="rounded-xl hover:bg-muted transition-colors h-10 w-10 shrink-0"
            onClick={toggleTheme}
            aria-label="Переключить тему"
        >
            {theme === "light" ? (
                <Moon className="h-[1.2rem] w-[1.2rem] text-muted-foreground" />
            ) : (
                <Sun className="h-[1.2rem] w-[1.2rem] text-yellow-400" />
            )}
        </Button>
    )
}
