"use client"

import { cn } from "@/lib/utils"
import { Slot } from "@radix-ui/react-slot"
import { forwardRef } from "react"
import { motion, HTMLMotionProps } from "framer-motion"

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    asChild?: boolean
    variant?: "default" | "outline" | "ghost" | "accent"
    size?: "default" | "sm" | "lg" | "icon"
}

// Convert native button props to motion props for the component
type MotionButtonProps = ButtonProps & Omit<HTMLMotionProps<"button">, keyof ButtonProps>

const Button = forwardRef<HTMLButtonElement, MotionButtonProps>(
    ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
        const Comp = (asChild ? Slot : motion.button) as any

        // We handle the motion specific props by using whileHover/whileTap directly if it's not asChild
        const motionProps = asChild ? {} : {
            whileHover: { scale: 1.02 },
            whileTap: { scale: 0.98 }
        }

        const variants = {
            default: "bg-primary text-white hover:bg-primary/90 text-glow shadow-[0_0_15px_rgba(59,130,246,0.5)]",
            outline: "border border-white/20 bg-transparent hover:bg-white/10 text-white",
            ghost: "hover:bg-white/10 hover:text-white text-white/80",
            accent: "bg-accent text-black font-semibold hover:bg-accent/90 shadow-[0_0_15px_rgba(34,197,94,0.5)]",
        }

        const sizes = {
            default: "h-11 px-6 py-2",
            sm: "h-9 rounded-md px-3",
            lg: "h-14 rounded-full px-8 text-lg text-glow-accent",
            icon: "h-11 w-11",
        }

        const baseClass = "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"

        return (
            <Comp
                className={cn(baseClass, variants[variant], sizes[size], className)}
                ref={ref}
                {...motionProps}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
