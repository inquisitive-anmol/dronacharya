"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { FEATURE_FLAGS } from "@/lib/featureFlags"
import { CheckCircle2, Loader2, Send } from "lucide-react"

export function BookingForm() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    // CRITICAL: Feature flag check
    if (!FEATURE_FLAGS.ENABLE_BOOKING_FORM) {
        return null;
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))

        if (FEATURE_FLAGS.ENABLE_EMAIL_AUTOMATION) {
            // Simulate backend hook for email automation
            console.log("Email Automation Triggered: Form data sent to CRM.")
        }

        setIsSubmitting(false)
        setIsSuccess(true)
    }

    return (
        <div className="glass-dark p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden h-full flex flex-col justify-center">
            {/* Dynamic Background Effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

            <AnimatePresence mode="wait">
                {!isSuccess ? (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="w-full relative z-10"
                    >
                        <h3 className="text-2xl font-bold text-white mb-2">Claim Your Spot</h3>
                        <p className="text-white/60 mb-8 text-sm">Takes less than 30 seconds.</p>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-white/80 ml-1">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    placeholder="e.g. John Doe"
                                    className="w-full h-12 bg-white/5 border border-white/10 rounded-xl px-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all font-sans"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="phone" className="text-sm font-medium text-white/80 ml-1">Phone Number</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    required
                                    placeholder="+91"
                                    className="w-full h-12 bg-white/5 border border-white/10 rounded-xl px-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all font-sans"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="goal" className="text-sm font-medium text-white/80 ml-1">Primary Goal</label>
                                <select
                                    id="goal"
                                    required
                                    className="w-full h-12 bg-white/5 border border-white/10 rounded-xl px-4 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all font-sans appearance-none cursor-pointer"
                                >
                                    <option value="" disabled selected className="text-black">Select an option</option>
                                    <option value="Fat Loss" className="text-black">Fat Loss & Toning</option>
                                    <option value="Muscle Gain" className="text-black">Muscle Gain & Strength</option>
                                    <option value="General Fitness" className="text-black">General Fitness</option>
                                    <option value="1:1 Coaching" className="text-black">1:1 Personal Coaching</option>
                                </select>
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                className="w-full h-14 mt-4 relative group shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <Loader2 className="animate-spin text-white" />
                                ) : (
                                    <span className="flex items-center gap-2">Book Free Trial <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></span>
                                )}
                            </Button>
                        </form>
                    </motion.div>
                ) : (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center text-center h-full relative z-10 py-10"
                    >
                        <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                            <CheckCircle2 size={40} className="text-accent" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">You're All Set!</h3>
                        <p className="text-white/70 max-w-[250px] mx-auto text-center leading-relaxed">
                            Our team will contact you shortly to confirm your free trial session.
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
