import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import Image from "next/image"
import { MobileNav } from "./mobile-nav"
import { NAV_LINKS } from "@/lib/data/nav-links"
import { ThemeToggle } from "./theme-toggle"
import { ExperimentalNav } from "./experimental-nav"

const LOGO_URL = "https://res.cloudinary.com/kineto-app/image/upload/v1744104612/logo_xindir.png";

export function Navbar() {
    return (
        <header className="sticky top-0 z-[90] w-full border-b border-[#c8c8c2] bg-[#eeeeeb]/95 text-black backdrop-blur supports-[backdrop-filter]:bg-[#eeeeeb]/80 dark:bg-[#eeeeeb]/95 dark:text-black">
            <div className="container grid min-h-16 grid-cols-[minmax(0,1fr)_auto] items-stretch px-3 sm:px-4 md:grid-cols-[270px_1fr_340px]">
                <Link
                    href="#"
                    className="flex min-w-0 items-center gap-3 border-r border-[#c8c8c2] pr-3 sm:pr-4"
                    aria-label="Darko Reka Katalin home"
                >
                    <span className="relative grid size-10 shrink-0 place-items-center border border-[#ff6a1a] bg-white">
                        <Image
                            src={LOGO_URL}
                            alt="DRK Logo"
                            width={28}
                            height={28}
                            className="size-7 object-contain"
                        />
                        <span className="absolute -right-1 -top-1 size-2 bg-[#ff6a1a]" />
                    </span>
                    <span className="min-w-0 leading-none">
                        <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-black/55">
                            Portfolio
                        </span>
                        <span className="block truncate text-sm font-black uppercase tracking-tight sm:text-base">
                            Darko Reka Katalin
                        </span>
                    </span>
                </Link>

                <nav className="hidden items-center justify-center gap-0 md:flex">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="flex h-full items-center border-r border-[#c8c8c2] px-4 font-mono text-[10px] uppercase tracking-[0.18em] text-black/65 transition-colors hover:bg-white hover:text-black"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden items-center justify-end gap-3 pl-4 md:flex">
                    <ExperimentalNav />
                    <ThemeToggle />
                    <a href="/Darko_Reka_CV.pdf" download>
                        <Button
                            size="sm"
                            className="h-9 rounded-none bg-[#ff6a1a] px-4 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white hover:bg-[#e85d12]"
                        >
                            <Download className="mr-2 size-4" />
                            Download CV
                        </Button>
                    </a>
                </div>

                <div className="flex items-center justify-end pl-3 sm:pl-4 md:hidden">
                    <MobileNav />
                </div>
            </div>
        </header>
    )
}
