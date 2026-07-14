"use client"

import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { ArrowUpRight, X } from "lucide-react"
import { Button } from "@/components/ui/button"

type ExperimentalNavProps = {
    fullWidth?: boolean
    onNavigate?: () => void
}

const navItems = [
    {
        code: "01",
        href: "#about",
        label: "About",
        title: "Profile",
        preview: "The origin point: who I am, how I think, and where the work is heading.",
        sticker: "DRK",
    },
    {
        code: "02",
        href: "#skills",
        label: "Skills",
        title: "Stack",
        preview: "A compact grid of the tools I use to build frontend, backend, mobile, and cloud surfaces.",
        sticker: "{ }",
    },
    {
        code: "03",
        href: "#projects",
        label: "Projects",
        title: "Work",
        preview: "Selected case files: product interfaces, thesis systems, and mobile care flows.",
        sticker: "UI",
    },
    {
        code: "04",
        href: "#certifications",
        label: "Certifications",
        title: "Proof",
        preview: "Learning records and verified fullstack development milestones.",
        sticker: "EDU",
    },
    {
        code: "05",
        href: "#recommendations",
        label: "Recommendations",
        title: "Voices",
        preview: "Professional references from team and academic contexts.",
        sticker: "REF",
    },
    {
        code: "06",
        href: "#contact",
        label: "Contact",
        title: "Contact",
        preview: "Open a direct channel through email, GitHub, or LinkedIn.",
        sticker: "HI",
    },
]

export function ExperimentalNav({ fullWidth = false, onNavigate }: ExperimentalNavProps) {
    const [activeIndex, setActiveIndex] = useState(0)
    const [mounted, setMounted] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        if (!open) {
            return
        }

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false)
            }

            if (event.key === "ArrowDown") {
                event.preventDefault()
                setActiveIndex((current) => (current + 1) % navItems.length)
            }

            if (event.key === "ArrowUp") {
                event.preventDefault()
                setActiveIndex((current) => (current - 1 + navItems.length) % navItems.length)
            }

            if (event.key === "Enter") {
                event.preventDefault()
                navigateTo(navItems[activeIndex].href)
            }
        }

        window.addEventListener("keydown", handleKeyDown)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener("keydown", handleKeyDown)
        }
    }, [activeIndex, open])

    const navigateTo = (href: string) => {
        setOpen(false)
        onNavigate?.()

        window.requestAnimationFrame(() => {
            document.querySelector(href)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            })
        })
    }

    const activeItem = navItems[activeIndex]

    return (
        <>
            <Button
                type="button"
                variant="outline"
                size={fullWidth ? "default" : "sm"}
                className={fullWidth ? "h-11 w-full justify-start" : "h-9"}
                onClick={() => setOpen(true)}
            >
                Explore
                <ArrowUpRight className="size-4" />
            </Button>

            {mounted && open
                ? createPortal(
                    <div className="fixed inset-0 z-[120] grid bg-[#ff2c50] text-black md:grid-cols-[0.45fr_0.55fr]">
                        <div className="relative hidden overflow-hidden bg-[#111827] text-white md:block">
                            <div className="absolute inset-0 bg-[linear-gradient(#ffffff12_1px,transparent_1px),linear-gradient(90deg,#ffffff12_1px,transparent_1px)] bg-[size:72px_72px]" />
                            <div className="absolute inset-8 border border-[#ff6a1a]/70" />
                            <div className="relative z-10 flex h-full flex-col justify-between p-10">
                                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.22em] text-white/55">
                                    <span>Experimental navigation</span>
                                    <span>{activeItem.code}</span>
                                </div>

                                <div>
                                    <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#ff6a1a]">
                                        Now viewing
                                    </p>
                                    <h2 className="mt-4 text-7xl font-black leading-none text-white">
                                        {activeItem.title}
                                    </h2>
                                    <p className="mt-6 max-w-md text-xl leading-8 text-white/66">
                                        {activeItem.preview}
                                    </p>
                                </div>

                                <div className="grid grid-cols-3 border border-white/20 bg-black/20 font-mono text-[10px] uppercase tracking-[0.18em]">
                                    <div className="border-r border-white/20 p-4">Arrows</div>
                                    <div className="border-r border-white/20 p-4">Enter</div>
                                    <div className="p-4">Escape</div>
                                </div>
                            </div>
                        </div>

                        <div className="relative flex min-h-screen flex-col overflow-y-auto px-4 py-16 sm:px-8 md:px-12">
                            <button
                                type="button"
                                className="absolute right-4 top-4 grid size-11 place-items-center border border-black bg-[#ff2c50] text-black transition-colors hover:bg-black hover:text-[#ff2c50]"
                                onClick={() => setOpen(false)}
                            >
                                <X className="size-6" />
                                <span className="sr-only">Close experimental navigation</span>
                            </button>

                            <div className="mx-auto flex w-full max-w-[680px] flex-1 flex-col justify-center">
                                <p className="mb-8 text-center font-mono text-xs font-black uppercase tracking-[0.24em]">
                                    Nonlinear portfolio map
                                </p>

                                <nav className="relative">
                                    {navItems.map((item, index) => {
                                        const isActive = activeIndex === index

                                        return (
                                            <button
                                                key={item.href}
                                                type="button"
                                                className={`group relative grid w-full grid-cols-[minmax(0,1fr)_auto] items-center border-4 border-black px-3 py-2 text-left transition-transform hover:translate-x-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white sm:px-6 sm:hover:translate-x-2 ${isActive ? "z-10 bg-white text-[#ff2c50]" : "bg-black text-[#ff2c50]"}`}
                                                onClick={() => navigateTo(item.href)}
                                                onFocus={() => setActiveIndex(index)}
                                                onMouseEnter={() => setActiveIndex(index)}
                                            >
                                                <span className="min-w-0 break-words text-[clamp(1.55rem,9vw,5.2rem)] font-black uppercase leading-[0.9] tracking-normal sm:leading-none">
                                                    {item.title}
                                                </span>
                                                <span className={`ml-3 grid size-11 place-items-center border-4 border-black bg-white font-mono text-[10px] font-black uppercase text-black transition-transform group-hover:rotate-6 sm:ml-4 sm:size-14 sm:text-xs ${isActive ? "scale-105 sm:scale-110" : ""}`}>
                                                    {item.sticker}
                                                </span>
                                            </button>
                                        )
                                    })}
                                </nav>

                                <div className="mt-8 grid gap-3 font-mono text-[10px] font-black uppercase tracking-[0.18em] sm:grid-cols-3">
                                    <div className="border border-black bg-white px-4 py-3">Hover previews</div>
                                    <div className="border border-black bg-white px-4 py-3">Arrow keys cycle</div>
                                    <div className="border border-black bg-white px-4 py-3">Enter jumps</div>
                                </div>
                            </div>
                        </div>
                    </div>,
                    document.body
                )
                : null}
        </>
    )
}
