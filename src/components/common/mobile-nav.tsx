"use client"

import { useState } from "react"
import Link from "next/link"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Download, Menu } from "lucide-react"
import { NAV_LINKS } from "@/lib/data/nav-links"
import { ThemeToggle } from "./theme-toggle"
import { ExperimentalNav } from "./experimental-nav"

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-expanded={open}
        aria-label="Open navigation"
        className="relative z-[95] grid size-10 place-items-center border border-[#c8c8c2] bg-white text-black transition-colors hover:bg-[#ff6a1a] hover:text-white md:hidden"
      >
        <span className="sr-only">Toggle menu</span>
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-[min(100vw,390px)] max-w-full border-l border-[#c8c8c2] bg-[#eeeeeb] p-0 text-black sm:w-[400px]"
      >
        <SheetTitle className="border-b border-[#c8c8c2] py-5 pl-5 pr-16 font-mono text-xs uppercase tracking-[0.22em] text-black/60">
          Navigation
        </SheetTitle>
        <nav className="flex flex-col">
          <div className="border-b border-[#c8c8c2] px-5 py-5">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-black/55">
              Experimental mode
            </p>
            <ExperimentalNav fullWidth onNavigate={() => setOpen(false)} />
          </div>
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b border-[#c8c8c2] px-5 py-5 font-mono text-sm uppercase tracking-[0.18em] transition-colors hover:bg-white hover:text-[#ff6a1a]"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="border-b border-[#c8c8c2] px-5 py-5">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-black/55">
              Theme
            </p>
            <ThemeToggle fullWidth />
          </div>
          <a
            href="/Darko_Reka_CV.pdf"
            download
            className="px-5 py-6"
          >
            <Button
              size="sm"
              className="h-11 w-full rounded-none bg-[#ff6a1a] font-mono text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#e85d12]"
            >
              <Download className="mr-2 size-4" />
              Download CV
            </Button>
          </a>
        </nav>
      </SheetContent>
    </Sheet>
  )
}

