"use client"

import { motion, Variants } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider"
import { ShieldCheck, Star } from "lucide-react"

// Test data for transformations
const transformations = [
    {
        id: 1,
        name: "Aman, 24",
        duration: "90 Days Transformation",
        result: "-12kg Fat Loss",
        testimonial: "Lost 10kg in 3 months. Best decision of my life.",
        beforeImage: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=800&auto=format&fit=crop", // placeholder
        afterImage: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop", // placeholder
    },
    {
        id: 2,
        name: "Vikram, 31",
        duration: "120 Days Transformation",
        result: "+8kg Muscle Gain",
        testimonial: null,
        beforeImage: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=800&auto=format&fit=crop", // placeholder
        afterImage: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop", // placeholder
    },
    {
        id: 3,
        name: "Priya, 28",
        duration: "6 Months Transformation",
        result: "-15kg Weight Loss",
        testimonial: "The trainers are truly world-class. My confidence is back.",
        beforeImage: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=800&auto=format&fit=crop", // placeholder
        afterImage: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop", // placeholder
    }
]

const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
}

const itemVariant: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
}

export function Transformations() {
    return (
        <section className="w-full py-24 bg-background relative overflow-hidden" id="transformations">
            {/* Subdued Glow Backgrounds */}
            <div className="absolute top-40 left-[-20%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] -z-10" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px] -z-10" />

            <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">

                {/* Header Area */}
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-2 text-xs md:text-sm font-bold tracking-widest text-primary/80 uppercase px-4 py-2 rounded-full glass-dark border-primary/20 mb-2"
                    >
                        <ShieldCheck size={16} className="text-primary text-glow" />
                        <span>500+ Transformations | 4.6<Star size={12} className="inline mb-1" /> Rated | Certified Coaches</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight"
                    >
                        Real People. <span className="text-primary text-glow">Real Transformations.</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-white/60 text-lg max-w-xl mx-auto"
                    >
                        These aren't models. These are our members who committed to change and trusted the process.
                    </motion.p>
                </div>

                {/* Grid Area */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {transformations.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={itemVariant}
                            className="flex flex-col glass-dark rounded-2xl border border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_10px_40px_rgba(59,130,246,0.15)] hover:-translate-y-2 group"
                        >
                            {/* Slider Header inside card overflow */}
                            <div className="rounded-t-2xl overflow-hidden">
                                <BeforeAfterSlider beforeImage={item.beforeImage} afterImage={item.afterImage} />
                            </div>

                            {/* Card Body */}
                            <div className="p-6 flex flex-col flex-1 relative z-10">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{item.name}</h3>
                                        <p className="text-sm text-white/50">{item.duration}</p>
                                    </div>
                                    <div className="glass bg-accent/20 px-3 py-1 rounded-lg border-accent/20">
                                        <p className="text-accent font-bold text-sm tracking-tight">{item.result}</p>
                                    </div>
                                </div>

                                {/* Optional Testimonial block */}
                                {item.testimonial && (
                                    <div className="mt-auto pt-4 border-t border-white/10">
                                        <p className="text-white/70 italic text-sm">"{item.testimonial}"</p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* CTA Below Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="flex justify-center"
                >
                    <Button size="lg" className="px-8 text-base">
                        Start Your Transformation Today <span className="ml-2">→</span>
                    </Button>
                </motion.div>

            </div>
        </section>
    )
}
