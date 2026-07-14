"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

type SheetContextValue = {
    open: boolean
    setOpen: (open: boolean) => void
}

const SheetContext = React.createContext<SheetContextValue | null>(null)

function useSheet() {
    const context = React.useContext(SheetContext)

    if (!context) {
        throw new Error("Sheet components must be used inside <Sheet>.")
    }

    return context
}

type SheetProps = {
    children: React.ReactNode
    defaultOpen?: boolean
    onOpenChange?: (open: boolean) => void
    open?: boolean
}

function Sheet({ children, defaultOpen = false, onOpenChange, open }: SheetProps) {
    const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
    const isControlled = open !== undefined
    const currentOpen = isControlled ? open : internalOpen

    const setOpen = React.useCallback(
        (nextOpen: boolean) => {
            if (!isControlled) {
                setInternalOpen(nextOpen)
            }

            onOpenChange?.(nextOpen)
        },
        [isControlled, onOpenChange]
    )

    return (
        <SheetContext.Provider value={{ open: currentOpen, setOpen }}>
            {children}
        </SheetContext.Provider>
    )
}

type SheetTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    asChild?: boolean
}

const SheetTrigger = React.forwardRef<HTMLButtonElement, SheetTriggerProps>(
    ({ asChild = false, children, onClick, ...props }, ref) => {
        const { setOpen } = useSheet()

        const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
            onClick?.(event)
            setOpen(true)
        }

        if (asChild && React.isValidElement<{ onClick?: React.MouseEventHandler<HTMLElement> }>(children)) {
            return React.cloneElement(children, {
                onClick: (event: React.MouseEvent<HTMLElement>) => {
                    children.props.onClick?.(event)
                    setOpen(true)
                },
            })
        }

        return (
            <button ref={ref} type="button" onClick={handleClick} {...props}>
                {children}
            </button>
        )
    }
)
SheetTrigger.displayName = "SheetTrigger"

function SheetPortal({ children }: { children: React.ReactNode }) {
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return null
    }

    return createPortal(children, document.body)
}

type SheetOverlayProps = React.HTMLAttributes<HTMLDivElement>

function SheetOverlay({ className, ...props }: SheetOverlayProps) {
    const { setOpen } = useSheet()

    return (
        <div
            className={cn("fixed inset-0 z-[100] bg-black/55 backdrop-blur-sm", className)}
            onPointerDown={() => setOpen(false)}
            {...props}
        />
    )
}

const sideClasses = {
    bottom: "inset-x-0 bottom-0 border-t",
    left: "inset-y-0 left-0 h-full w-[320px] border-r sm:w-[400px]",
    right: "inset-y-0 right-0 h-full w-[320px] border-l sm:w-[400px]",
    top: "inset-x-0 top-0 border-b",
} as const

type SheetContentProps = React.HTMLAttributes<HTMLDivElement> & {
    side?: keyof typeof sideClasses
}

const SheetContent = React.forwardRef<HTMLDivElement, SheetContentProps>(
    ({ children, className, side = "right", ...props }, ref) => {
        const { open, setOpen } = useSheet()

        React.useEffect(() => {
            if (!open) {
                return
            }

            const previousOverflow = document.body.style.overflow
            document.body.style.overflow = "hidden"

            const handleKeyDown = (event: KeyboardEvent) => {
                if (event.key === "Escape") {
                    setOpen(false)
                }
            }

            document.addEventListener("keydown", handleKeyDown)
            return () => {
                document.body.style.overflow = previousOverflow
                document.removeEventListener("keydown", handleKeyDown)
            }
        }, [open, setOpen])

        if (!open) {
            return null
        }

        return (
            <SheetPortal>
                <SheetOverlay />
                <div
                    ref={ref}
                    className={cn(
                        "fixed z-[110] overflow-y-auto border-[#c8c8c2] bg-[#eeeeeb] text-black shadow-[0_28px_90px_rgba(20,20,20,0.24)]",
                        sideClasses[side],
                        className
                    )}
                    role="dialog"
                    aria-modal="true"
                    {...props}
                >
                    <button
                        type="button"
                        aria-label="Close navigation"
                        className="absolute right-4 top-4 grid size-9 place-items-center border border-[#c8c8c2] bg-white text-black transition-colors hover:bg-[#ff6a1a] hover:text-white"
                        onClick={() => setOpen(false)}
                    >
                        <X className="size-4" />
                        <span className="sr-only">Close</span>
                    </button>
                    {children}
                </div>
            </SheetPortal>
        )
    }
)
SheetContent.displayName = "SheetContent"

function SheetClose({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
    const { setOpen } = useSheet()

    return (
        <button
            type="button"
            className={cn("font-mono text-xs font-bold uppercase tracking-[0.14em]", className)}
            onClick={() => setOpen(false)}
            {...props}
        >
            {children}
        </button>
    )
}

function SheetHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={cn("border-b border-[#c8c8c2] px-5 py-5", className)} {...props} />
}

function SheetFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={cn("border-t border-[#c8c8c2] px-5 py-5", className)} {...props} />
}

const SheetTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
    ({ className, ...props }, ref) => (
        <h2
            ref={ref}
            className={cn("font-mono text-xs font-bold uppercase tracking-[0.22em] text-black/60", className)}
            {...props}
        />
    )
)
SheetTitle.displayName = "SheetTitle"

const SheetDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
    ({ className, ...props }, ref) => (
        <p ref={ref} className={cn("text-sm leading-6 text-black/60", className)} {...props} />
    )
)
SheetDescription.displayName = "SheetDescription"

export {
    Sheet,
    SheetPortal,
    SheetOverlay,
    SheetTrigger,
    SheetClose,
    SheetContent,
    SheetHeader,
    SheetFooter,
    SheetTitle,
    SheetDescription,
}
