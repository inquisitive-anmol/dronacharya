"use client"

import { motion, Variants } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { Star, Users, Award } from "lucide-react"

const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
}

const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15
        }
    }
}

export function Hero() {
    return (
        <section className="relative w-full min-h-screen flex items-center justify-start overflow-hidden pt-20">
            {/* Background Image with Zoom/Parallax effect */}
            <motion.div
                className="absolute inset-0 z-0"
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 10, ease: "easeOut" }}
            >
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2940&auto=format&fit=crop')" }}
                />
                {/* Dark overlay & gradient (black -> transparent) */}
                <div className="absolute inset-0 bg-black/60 md:bg-black/40" />
                <div className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-transparent" />
                <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />
            </motion.div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Main Content Area */}
                    <motion.div
                        className="flex flex-col space-y-6 max-w-2xl mx-auto lg:mx-0 text-center lg:text-left mt-10 lg:mt-0"
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.h1
                            variants={fadeUpVariant}
                            className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white leading-[1.1] tracking-tight"
                        >
                            Transform Your Body in 90 Days —{" "}
                            <span className="text-primary text-glow inline-block">Not Just Another Gym Membership</span>
                        </motion.h1>

                        <motion.p
                            variants={fadeUpVariant}
                            className="text-lg md:text-xl text-white/80 font-sans max-w-lg mx-auto lg:mx-0"
                        >
                            Personal coaching. Real transformations. Proven results in Noida.
                        </motion.p>

                        <motion.div
                            variants={fadeUpVariant}
                            className="flex items-center justify-center lg:justify-start gap-2 text-white/60 text-sm font-medium"
                        >
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-zinc-800 overflow-hidden">
                                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Member" className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                            <span className="ml-2">Join <span className="text-white font-bold">500+ members</span> who changed their physique with us</span>
                        </motion.div>

                        <motion.div
                            variants={fadeUpVariant}
                            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
                        >
                            <Button size="lg" className="w-full sm:w-auto relative group overflow-hidden">
                                <span className="relative z-10">Book Free Trial</span>
                                <span className="absolute inset-0 bg-linear-to-r from-primary/0 via-white/20 to-primary/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                            </Button>
                            <Button size="lg" variant="ghost" className="w-full sm:w-auto mt-2 sm:mt-0 glass hover:bg-white/10 hover:border-white/20">
                                View Transformations
                            </Button>
                        </motion.div>
                    </motion.div>

                    {/* Floating Stats Area (Visible on larger screens mostly, but scales down) */}
                    <motion.div
                        className="flex flex-col gap-4 relative justify-center lg:justify-end items-center lg:items-end w-full lg:max-w-sm ml-auto pb-10 lg:pb-0"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    >
                        <div className="glass-dark p-5 rounded-2xl flex items-center gap-4 w-full max-w-[280px] transform hover:scale-105 transition-transform duration-300 border-l-4 border-l-accent shadow-lg shadow-accent/10">
                            <div className="bg-accent/20 p-3 rounded-xl text-accent">
                                <Star size={24} fill="currentColor" />
                            </div>
                            <div>
                                <p className="text-white font-bold text-xl leading-none">4.6★</p>
                                <p className="text-white/60 text-sm font-medium mt-1">Google Rating</p>
                            </div>
                        </div>

                        <div className="glass-dark p-5 rounded-2xl flex items-center gap-4 w-full max-w-[280px] lg:-ml-12 transform hover:scale-105 transition-transform duration-300 border-l-4 border-l-primary shadow-lg shadow-primary/10">
                            <div className="bg-primary/20 p-3 rounded-xl text-primary">
                                <Users size={24} />
                            </div>
                            <div>
                                <p className="text-white font-bold text-xl leading-none">500+</p>
                                <p className="text-white/60 text-sm font-medium mt-1">Transformations</p>
                            </div>
                        </div>

                        <div className="glass-dark p-5 rounded-2xl flex items-center gap-4 w-full max-w-[280px] transform hover:scale-105 transition-transform duration-300 border-l-4 border-l-white/50 shadow-lg">
                            <div className="bg-white/10 p-3 rounded-xl text-white">
                                <Award size={24} />
                            </div>
                            <div>
                                <p className="text-white font-bold text-xl leading-none">Certified</p>
                                <p className="text-white/60 text-sm font-medium mt-1">Expert Trainers</p>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    )
}
