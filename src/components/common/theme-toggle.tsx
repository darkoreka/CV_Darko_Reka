"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

type ThemeToggleProps = {
    fullWidth?: boolean
}

export function ThemeToggle({ fullWidth = false }: ThemeToggleProps) {
    const { resolvedTheme, setTheme } = useTheme()

    const toggleTheme = () => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark")
    }

    return (
        <Button
            type="button"
            variant="outline"
            size={fullWidth ? "default" : "icon"}
            className={`relative rounded-none border-[#c8c8c2] bg-white text-black hover:bg-[#ff6a1a] hover:text-white ${fullWidth ? "h-11 w-full justify-start px-4 font-mono text-xs font-bold uppercase tracking-[0.16em]" : "size-9"}`}
            onClick={toggleTheme}
        >
            <span className="relative grid size-5 place-items-center">
                <Sun className="absolute size-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute size-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </span>
            {fullWidth && <span className="ml-3">Toggle theme</span>}
            <span className="sr-only">Toggle theme</span>
        </Button>
    )
}
