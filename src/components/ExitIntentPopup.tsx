"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FEATURE_FLAGS } from "@/lib/featureFlags"
import { Button } from "@/components/ui/Button"
import { X, Gift } from "lucide-react"

export function ExitIntentPopup() {
    const [isVisible, setIsVisible] = useState(false)
    const [hasTriggered, setHasTriggered] = useState(false)

    useEffect(() => {
        // Only engage observer if feature is ON and hasn't triggered yet
        if (!FEATURE_FLAGS.ENABLE_EXIT_INTENT) return;
        if (hasTriggered) return;

        let timeoutId: NodeJS.Timeout;

        const handleMouseLeave = (e: MouseEvent) => {
            // If the mouse leaves from the top of the window, assume exit intent
            if (e.clientY <= 0) {
                setIsVisible(true)
                setHasTriggered(true)
            }
        }

        // Mobile fallback (trigger after 30 seconds if cursor not detected)
        const isMobile = window.innerWidth < 768;
        if (isMobile) {
            timeoutId = setTimeout(() => {
                setIsVisible(true)
                setHasTriggered(true)
            }, 30000)
        } else {
            document.addEventListener("mouseleave", handleMouseLeave)
        }

        return () => {
            document.removeEventListener("mouseleave", handleMouseLeave)
            clearTimeout(timeoutId)
        }
    }, [hasTriggered])

    if (!FEATURE_FLAGS.ENABLE_EXIT_INTENT) {
        return null;
    }

    const handleClose = () => setIsVisible(false)

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        onClick={handleClose}
                    />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className="relative w-full max-w-md bg-background border border-white/20 rounded-3xl p-8 shadow-[0_0_50px_rgba(59,130,246,0.3)] z-10 overflow-hidden"
                    >
                        {/* BG Effects */}
                        <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full blur-[60px] pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-accent/20 rounded-full blur-[60px] pointer-events-none" />

                        {/* Close Button */}
                        <button
                            onClick={handleClose}
                            className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors bg-white/5 rounded-full p-1"
                        >
                            <X size={20} />
                        </button>

                        {/* Content */}
                        <div className="flex flex-col items-center text-center mt-2 relative z-10">
                            <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                                <Gift size={32} className="text-accent" />
                            </div>

                            <h3 className="text-3xl font-heading font-bold text-white mb-2 leading-tight">Wait! Get a <span className="text-primary">Free Diet Plan</span></h3>
                            <p className="text-white/70 mb-8 leading-relaxed">
                                Before you go, let us send you a proven 7-day muscle-building and fat-loss diet guide absolutely free. No strings attached.
                            </p>

                            <div className="w-full space-y-3">
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="w-full h-12 bg-white/5 border border-white/10 rounded-xl px-4 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary/50 font-sans"
                                />
                                <Button size="lg" className="w-full h-12">
                                    Send Me the Plan
                                </Button>
                                <button onClick={handleClose} className="text-xs font-semibold text-white/40 hover:text-white mt-4 transition-colors">
                                    No thanks, I don't want free results
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}
