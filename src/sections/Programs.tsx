"use client"

import { motion, Variants } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { CheckCircle2, Zap } from "lucide-react"

const programs = [
    {
        id: "muscle-gain",
        title: "Muscle & Strength",
        description: "Build lean muscle mass and serious strength with progressive overload.",
        duration: "12 Weeks",
        benefits: [
            "Hypertrophy workout splits",
            "Macro & nutrition planning",
            "Form correction & tracking",
            "Strength milestones"
        ],
        ctaText: "Join Program",
        isPopular: false,
        slots: "Only 12 slots per batch"
    },
    {
        id: "fat-loss",
        title: "Fat Loss Transformation",
        description: "Burn stubborn fat, build confidence, and transform your lifestyle.",
        duration: "90 Days",
        benefits: [
            "Customized conditioning plan",
            "Sustainable diet guidance",
            "Weekly progress check-ins",
            "Dedicated trainer support"
        ],
        ctaText: "Apply Now",
        isPopular: true,
        slots: "Only 8 slots remaining"
    },
    {
        id: "personal-training",
        title: "1:1 Personal Coaching",
        description: "Elite, undivided attention tailored purely to your unique goals and schedule.",
        duration: "Ongoing",
        benefits: [
            "100% personalized programming",
            "Daily habit & nutrition coaching",
            "Priority scheduling",
            "Direct trainer communication"
        ],
        ctaText: "Book Consultation",
        isPopular: false,
        slots: "Limited availability"
    }
]

const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15
        }
    }
}

const itemVariant: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
}

export function Programs() {
    return (
        <section className="w-full py-24 bg-background relative overflow-hidden" id="programs">
            {/* Background Gradients */}
            <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] -z-10" />
            <div className="absolute bottom-0 left-[-10%] w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] -z-10" />

            <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">

                {/* Section Header */}
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight"
                    >
                        Choose Your <span className="text-primary text-glow">Transformation Path</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-white/60 text-lg max-w-2xl mx-auto"
                    >
                        We don't sell memberships. We sell results. Select the program that aligns with your goals and let our experts handle the rest.
                    </motion.p>
                </div>

                {/* Programs Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center mb-16"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {programs.map((program) => (
                        <motion.div
                            key={program.id}
                            variants={itemVariant}
                            className={`flex flex-col relative group transition-all duration-300 ${program.isPopular
                                    ? "glass border-primary/40 shadow-[0_0_40px_rgba(59,130,246,0.15)] transform lg:scale-105 z-10 hover:shadow-[0_0_50px_rgba(59,130,246,0.25)] hover:-translate-y-2 rounded-2xl"
                                    : "glass-dark border-white/5 hover:border-white/20 hover:shadow-xl hover:-translate-y-1 rounded-2xl"
                                }`}
                        >
                            {/* Popular Badge */}
                            {program.isPopular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.5)] flex items-center gap-1 z-20">
                                    <Zap size={14} className="animate-pulse" /> Most Popular
                                </div>
                            )}

                            <div className="p-8 flex flex-col flex-1">
                                {/* Header info */}
                                <div className="mb-6">
                                    <span className={`text-xs font-bold tracking-widest uppercase mb-3 block ${program.isPopular ? "text-accent" : "text-primary"}`}>
                                        {program.duration}
                                    </span>
                                    <h3 className="text-2xl font-bold text-white mb-3">
                                        {program.title}
                                    </h3>
                                    <p className="text-white/70 text-sm leading-relaxed min-h-[60px]">
                                        {program.description}
                                    </p>
                                </div>

                                <hr className={`my-6 border-t ${program.isPopular ? "border-white/20" : "border-white/10"}`} />

                                {/* Benefits List */}
                                <ul className="space-y-4 mb-8 flex-1 text-sm text-white/80">
                                    {program.benefits.map((benefit, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <CheckCircle2 size={18} className={`shrink-0 mt-0.5 ${program.isPopular ? "text-primary" : "text-white/40"}`} />
                                            <span>{benefit}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Slots & CTA */}
                                <div className="mt-auto">
                                    <p className="text-xs text-center font-medium text-white/50 mb-3 block group-hover:text-white/80 transition-colors">
                                        ⏳ {program.slots}
                                    </p>
                                    <Button
                                        className={`w-full ${program.isPopular ? "shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]" : ""}`}
                                        variant={program.isPopular ? "default" : "outline"}
                                    >
                                        {program.ctaText}
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Global CTA and Microcopy */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-col items-center justify-center text-center glass-dark max-w-3xl mx-auto rounded-3xl p-8 border border-white/5"
                >
                    <p className="text-white/80 text-lg mb-6 max-w-xl">
                        Not sure which program is right for you? Book a free trial and get expert guidance tailored to your body type.
                    </p>
                    <Button size="lg" className="px-10 h-14 text-base relative overflow-hidden group">
                        <span className="relative z-10 flex items-center gap-2">
                            Book Free Trial <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </span>
                        <span className="absolute inset-0 bg-linear-to-r from-primary/0 via-white/20 to-primary/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                    </Button>
                </motion.div>

            </div>
        </section>
    )
}
