"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

type DialogContextValue = {
    open: boolean
    setOpen: (open: boolean) => void
}

const DialogContext = React.createContext<DialogContextValue | null>(null)

function useDialog() {
    const context = React.useContext(DialogContext)

    if (!context) {
        throw new Error("Dialog components must be used inside <Dialog>.")
    }

    return context
}

type DialogProps = {
    children: React.ReactNode
    defaultOpen?: boolean
    onOpenChange?: (open: boolean) => void
    open?: boolean
}

function Dialog({ children, defaultOpen = false, onOpenChange, open }: DialogProps) {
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
        <DialogContext.Provider value={{ open: currentOpen, setOpen }}>
            {children}
        </DialogContext.Provider>
    )
}

type DialogTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    asChild?: boolean
}

const DialogTrigger = React.forwardRef<HTMLButtonElement, DialogTriggerProps>(
    ({ asChild = false, children, onClick, ...props }, ref) => {
        const { setOpen } = useDialog()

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
DialogTrigger.displayName = "DialogTrigger"

function DialogPortal({ children }: { children: React.ReactNode }) {
    const [mounted, setMounted] = React.useState(false)

    React.useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return null
    }

    return createPortal(children, document.body)
}

function DialogOverlay({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    const { setOpen } = useDialog()

    return (
        <div
            className={cn("fixed inset-0 z-50 bg-black/55 backdrop-blur-sm", className)}
            onMouseDown={() => setOpen(false)}
            {...props}
        />
    )
}

type DialogContentProps = React.HTMLAttributes<HTMLDivElement>

const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
    ({ children, className, ...props }, ref) => {
        const { open, setOpen } = useDialog()

        React.useEffect(() => {
            if (!open) {
                return
            }

            const handleKeyDown = (event: KeyboardEvent) => {
                if (event.key === "Escape") {
                    setOpen(false)
                }
            }

            document.addEventListener("keydown", handleKeyDown)
            return () => document.removeEventListener("keydown", handleKeyDown)
        }, [open, setOpen])

        if (!open) {
            return null
        }

        return (
            <DialogPortal>
                <DialogOverlay />
                <div
                    ref={ref}
                    className={cn(
                        "fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 border border-[#202020] bg-[#eeeeeb] text-black shadow-[0_28px_90px_rgba(20,20,20,0.24)]",
                        className
                    )}
                    role="dialog"
                    aria-modal="true"
                    {...props}
                >
                    <button
                        type="button"
                        className="absolute right-4 top-4 grid size-9 place-items-center border border-[#c8c8c2] bg-white text-black transition-colors hover:bg-[#ff6a1a] hover:text-white"
                        onClick={() => setOpen(false)}
                    >
                        <X className="size-4" />
                        <span className="sr-only">Close</span>
                    </button>
                    {children}
                </div>
            </DialogPortal>
        )
    }
)
DialogContent.displayName = "DialogContent"

function DialogClose({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
    const { setOpen } = useDialog()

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

function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={cn("border-b border-[#c8c8c2] px-5 py-5", className)} {...props} />
}

function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={cn("border-t border-[#c8c8c2] px-5 py-5", className)} {...props} />
}

const DialogTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
    ({ className, ...props }, ref) => (
        <h2
            ref={ref}
            className={cn("font-mono text-xs font-bold uppercase tracking-[0.22em] text-black/60", className)}
            {...props}
        />
    )
)
DialogTitle.displayName = "DialogTitle"

const DialogDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
    ({ className, ...props }, ref) => (
        <p ref={ref} className={cn("text-sm leading-6 text-black/60", className)} {...props} />
    )
)
DialogDescription.displayName = "DialogDescription"

export {
    Dialog,
    DialogPortal,
    DialogOverlay,
    DialogTrigger,
    DialogClose,
    DialogContent,
    DialogHeader,
    DialogFooter,
    DialogTitle,
    DialogDescription,
}
