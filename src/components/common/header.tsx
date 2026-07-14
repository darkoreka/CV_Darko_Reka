"use client"

import { useEffect, useRef, useState } from "react"
import type { PointerEvent } from "react"
import { createPortal } from "react-dom"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import { PhotoCarousel } from "./photo-carousel"
import Link from "next/link"

type DragPosition = {
    x: number
    y: number
}

type DragSize = {
    width: number
}

const DEFAULT_VIEWPORT_TOP = 112
const DEFAULT_VIEWPORT_WIDTH = 430
const VIEWPORT_EDGE_GAP = 16

export function Header() {
    const profileViewportSlotRef = useRef<HTMLDivElement>(null)
    const profileViewportRef = useRef<HTMLDivElement>(null)
    const dragOffsetRef = useRef<DragPosition>({ x: 0, y: 0 })
    const [isBrowser, setIsBrowser] = useState(false)
    const [dragPosition, setDragPosition] = useState<DragPosition>({
        x: VIEWPORT_EDGE_GAP,
        y: DEFAULT_VIEWPORT_TOP,
    })
    const [dragSize, setDragSize] = useState<DragSize>({
        width: DEFAULT_VIEWPORT_WIDTH,
    })
    const [isDragging, setIsDragging] = useState(false)

    useEffect(() => {
        setIsBrowser(true)

        const slot = profileViewportSlotRef.current
        if (!slot) {
            return
        }

        const rect = slot.getBoundingClientRect()
        const width = Math.min(
            rect.width || DEFAULT_VIEWPORT_WIDTH,
            window.innerWidth - VIEWPORT_EDGE_GAP * 2
        )
        const left = Math.min(
            Math.max(rect.left, VIEWPORT_EDGE_GAP),
            window.innerWidth - width - VIEWPORT_EDGE_GAP
        )
        const top = Math.max(rect.top, DEFAULT_VIEWPORT_TOP)

        setDragSize({ width })
        setDragPosition({
            x: left + window.scrollX,
            y: top + window.scrollY,
        })
    }, [])

    useEffect(() => {
        if (!isDragging) {
            return
        }

        const handlePointerMove = (event: globalThis.PointerEvent) => {
            setDragPosition({
                x: event.pageX - dragOffsetRef.current.x,
                y: event.pageY - dragOffsetRef.current.y,
            })
        }

        const stopDragging = () => {
            setIsDragging(false)
        }

        window.addEventListener("pointermove", handlePointerMove)
        window.addEventListener("pointerup", stopDragging)
        window.addEventListener("pointercancel", stopDragging)

        return () => {
            window.removeEventListener("pointermove", handlePointerMove)
            window.removeEventListener("pointerup", stopDragging)
            window.removeEventListener("pointercancel", stopDragging)
        }
    }, [isDragging])

    const handleDragStart = (event: PointerEvent<HTMLDivElement>) => {
        if (event.button !== 0) {
            return
        }

        if (
            event.target instanceof HTMLElement &&
            event.target.closest("button, a, input, textarea, select")
        ) {
            return
        }

        const rect = profileViewportRef.current?.getBoundingClientRect()
        if (!rect) {
            return
        }

        event.preventDefault()
        const pageLeft = rect.left + window.scrollX
        const pageTop = rect.top + window.scrollY

        dragOffsetRef.current = {
            x: event.pageX - pageLeft,
            y: event.pageY - pageTop,
        }
        setDragSize({ width: rect.width })
        setDragPosition({ x: pageLeft, y: pageTop })
        setIsDragging(true)
    }

    const viewportStyle = {
        left: dragPosition.x,
        position: "absolute" as const,
        top: dragPosition.y,
        width: dragSize.width,
        zIndex: 80,
    }

    const shouldPortalViewport = isBrowser

    const profileViewport = (
        <div
            ref={profileViewportRef}
            className="relative z-10 select-none"
            style={viewportStyle}
        >
            <div className="relative border border-[#202020] bg-[#dededa] p-3 shadow-[22px_28px_70px_rgba(0,0,0,0.20)]">
                <div className="mb-3 grid grid-cols-[1fr_auto] border border-[#c8c8c2] bg-[#eeeeeb]">
                    <div
                        className={`px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-black/60 ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
                        onPointerDown={handleDragStart}
                        style={{ touchAction: "none" }}
                    >
                        Profile viewport
                    </div>
                    <div className="border-l border-[#c8c8c2] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff6a1a]">
                        Live
                    </div>
                </div>
                <div className="relative aspect-square overflow-hidden border border-[#c8c8c2] bg-[#eeeeeb]">
                    <PhotoCarousel />
                </div>
            </div>
        </div>
    )

    return (
        <section className="bg-[#eeeeeb] px-4 text-black dark:bg-[#eeeeeb] dark:text-black">
            <div className="container">
                <div className="relative overflow-hidden border-x border-[#c8c8c2] bg-[linear-gradient(#d1d1cb_1px,transparent_1px),linear-gradient(90deg,#d1d1cb_1px,transparent_1px)] bg-[size:25%_180px,25%_180px]">
                    <div className="absolute left-5 top-5 grid size-7 place-items-center border border-[#b7b7b1] text-sm text-black/40">
                        x
                    </div>
                    <div className="absolute right-5 top-5 size-2.5 bg-[#ff6a1a]" />
                    <div className="absolute bottom-32 left-5 size-2.5 bg-[#ff6a1a]" />
                    <div className="absolute bottom-32 right-5 size-2.5 bg-[#ff6a1a]" />

                    <div className="grid min-h-[620px] items-center gap-10 px-5 py-20 md:grid-cols-[1.05fr_0.95fr] md:px-10 md:py-24 lg:min-h-[720px]">
                        <div className="relative z-10 max-w-[720px]">
                            <p className="mb-6 font-mono text-xs font-bold uppercase tracking-[0.22em] text-black/55">
                                Portfolio interface / Fullstack focus
                            </p>
                            <h1 className="text-5xl font-black leading-none text-[#202020] sm:text-6xl lg:text-8xl">
                                Hi! I&apos;m a Fullstack Developer
                            </h1>
                            <p className="mt-6 max-w-[560px] text-lg leading-8 text-black/70 md:text-xl md:leading-9">
                                Passionate about building engaging and user-friendly web applications.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link href="#contact">
                                    <Button className="h-12 rounded-none bg-[#ff6a1a] px-6 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#e85d12]">
                                        Contact Me
                                        <ChevronRight className="ml-2 size-4" />
                                    </Button>
                                </Link>
                                <Link href="#projects">
                                    <Button
                                        variant="outline"
                                        className="h-12 rounded-none border-[#202020] bg-white px-6 font-mono text-xs font-bold uppercase tracking-[0.14em] text-black hover:bg-[#202020] hover:text-white"
                                    >
                                        View Projects
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        <div
                            ref={profileViewportSlotRef}
                            className="relative z-10 mx-auto min-h-[430px] w-full max-w-[430px]"
                        >
                            <div className="group absolute -left-8 top-10 z-0 hidden h-40 w-20 border border-[#c8c8c2] bg-white/70 shadow-[14px_18px_34px_rgba(0,0,0,0.12)] md:block">
                                <div className="h-full bg-[linear-gradient(#d1d1cb_1px,transparent_1px),linear-gradient(90deg,#d1d1cb_1px,transparent_1px)] bg-[size:20px_20px]" />
                                <span className="absolute bottom-2 left-2 right-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    <span className="block bg-[#eeeeeb] p-1 font-mono text-[8px] uppercase leading-tight text-black/70">
                                        404: boring UI not found
                                    </span>
                                </span>
                            </div>
                            <div className="group absolute -right-6 bottom-12 z-0 hidden h-28 w-28 border border-black bg-black p-3 text-white shadow-[14px_18px_34px_rgba(0,0,0,0.18)] md:block">
                                <div className="mb-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                                    <span>UI</span>
                                    <span>01</span>
                                </div>
                                <div className="grid h-14 place-items-center bg-[#eeeeeb] text-black">
                                    <span className="font-mono text-xl font-black">DRK</span>
                                </div>
                                <span className="mt-2 block opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                    <span className="font-mono text-[8px] uppercase leading-tight text-white/75">
                                        no bugs, just plot twists
                                    </span>
                                </span>
                            </div>
                            {shouldPortalViewport ? (
                                <div className="relative z-10 min-h-[430px]" aria-hidden="true" />
                            ) : (
                                profileViewport
                            )}
                        </div>
                    </div>

                    <div className="grid border-t border-[#c8c8c2] bg-[#eeeeeb] sm:grid-cols-4">
                        {["Next.js", "React", "Tailwind", "AI-driven UI"].map((item) => (
                            <div
                                key={item}
                                className="flex min-h-20 items-center justify-center border-b border-r border-[#c8c8c2] px-4 font-mono text-sm font-black uppercase sm:border-b-0"
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {shouldPortalViewport ? createPortal(profileViewport, document.body) : null}
        </section>
    )
}
