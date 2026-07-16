import * as React from "react"
import { cn } from "@/lib/utils"

type ButtonVariant = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
type ButtonSize = "default" | "sm" | "lg" | "icon"

const baseClasses =
    "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-none border font-mono font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6a1a] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0"

const variantClasses: Record<ButtonVariant, string> = {
    default: "border-[#ff6a1a] bg-[#ff6a1a] text-white hover:bg-[#e85d12] dark:hover:bg-[#ff8a3d] dark:hover:text-[#111110]",
    destructive: "border-red-600 bg-red-600 text-white hover:bg-red-700 dark:hover:bg-red-500 dark:hover:text-[#111110]",
    outline: "border-[#202020] bg-white text-black hover:bg-[#202020] hover:text-white dark:border-[#f3f3ee] dark:bg-[#24241f] dark:text-[#f3f3ee] dark:hover:border-[#ff8a3d] dark:hover:bg-[#ff8a3d] dark:hover:text-[#111110]",
    secondary: "border-[#202020] bg-[#202020] text-white hover:bg-black dark:border-[#f3f3ee] dark:bg-[#f3f3ee] dark:text-[#111110] dark:hover:border-[#ff8a3d] dark:hover:bg-[#ff8a3d] dark:hover:text-[#111110]",
    ghost: "border-transparent bg-transparent text-black hover:border-[#c8c8c2] hover:bg-white dark:text-[#f3f3ee] dark:hover:border-[#3c3c35] dark:hover:bg-[#2d2d28] dark:hover:text-[#f3f3ee]",
    link: "border-transparent bg-transparent px-0 text-black underline-offset-4 hover:text-[#ff6a1a] hover:underline dark:text-[#f3f3ee] dark:hover:text-[#ff8a3d]",
}

const sizeClasses: Record<ButtonSize, string> = {
    default: "h-11 px-5 text-xs",
    sm: "h-9 px-4 text-[10px]",
    lg: "h-12 px-7 text-xs",
    icon: "size-9 p-0",
}

export function buttonVariants({
    className,
    size = "default",
    variant = "default",
}: {
    className?: string
    size?: ButtonSize
    variant?: ButtonVariant
} = {}) {
    return cn(baseClasses, variantClasses[variant], sizeClasses[size], className)
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    asChild?: boolean
    size?: ButtonSize
    variant?: ButtonVariant
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ asChild = false, className, size = "default", variant = "default", children, ...props }, ref) => {
        const classes = buttonVariants({ className, size, variant })

        if (asChild && React.isValidElement<{ className?: string }>(children)) {
            return React.cloneElement(children, {
                className: cn(classes, children.props.className),
            })
        }

        return (
            <button className={classes} ref={ref} {...props}>
                {children}
            </button>
        )
    }
)
Button.displayName = "Button"

export { Button }
