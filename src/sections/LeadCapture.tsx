"use client"

import { motion } from "framer-motion"
import { BookingForm } from "@/components/BookingForm"
import { CheckCircle2, Trophy, Clock } from "lucide-react"

export function LeadCapture() {
    return (
        <section className="w-full py-24 bg-background relative overflow-hidden border-t border-white/5" id="book-trial">

            {/* Abstract Backgrounds */}
            <div className="absolute top-1/2 left-[20%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] -z-10 translate-y-[-50%]" />

            <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* LEFT SIDE: Copy & Urgency */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col max-w-xl"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark border-primary/20 text-primary uppercase tracking-widest text-xs font-bold mb-6 self-start">
                            <Trophy size={14} /> Limited Time Offer
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white leading-[1.1] mb-6 tracking-tight">
                            Your Transformation Starts With <span className="text-primary text-glow">One Step.</span>
                        </h2>

                        <p className="text-lg md:text-xl text-white/70 mb-10 leading-relaxed font-sans">
                            Stop guessing. Book a free trial session and get a personalized fitness roadmap from our elite trainers today.
                        </p>

                        <ul className="space-y-5 mb-12">
                            {[
                                "Free 1-on-1 body assessment",
                                "Personalized workout strategy",
                                "Actionable diet & nutrition guidance"
                            ].map((benefit, i) => (
                                <li key={i} className="flex items-center gap-4 text-white/90 font-medium">
                                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                                        <CheckCircle2 size={18} className="text-primary" />
                                    </div>
                                    {benefit}
                                </li>
                            ))}
                        </ul>

                        {/* Urgency Line */}
                        <div className="glass-dark border-l-4 border-l-accent p-4 rounded-xl flex items-center gap-4">
                            <Clock size={24} className="text-accent shrink-0" />
                            <p className="text-white font-medium text-sm md:text-base">
                                <span className="text-accent font-bold">Action Required:</span> Only limited trial slots available this week due to high demand.
                            </p>
                        </div>
                    </motion.div>

                    {/* RIGHT SIDE: Booking Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="w-full lg:max-w-md ml-auto"
                    >
                        <BookingForm />
                    </motion.div>

                </div>
            </div>
        </section>
    )
}
