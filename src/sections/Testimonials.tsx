"use client"

import { useState } from "react"
import { motion, Variants } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { Star, Play, CheckCircle2 } from "lucide-react"

// Mock Data
const textTestimonials = [
    {
        id: 1,
        name: "Rahul S.",
        image: "https://i.pravatar.cc/150?img=11",
        tag: "Lost 12kg",
        text: "I lost 12kg in 3 months. The trainers actually care and guide you at every step. Hands down the best gym experience in Noida.",
        featured: true
    },
    {
        id: 2,
        name: "Sneha P.",
        image: "https://i.pravatar.cc/150?img=5",
        tag: "Gained Muscle",
        text: "Switched here for the 1:1 coaching. The attention to form and progressive overload is unmatched. Highly recommend.",
        featured: false
    },
    {
        id: 3,
        name: "Karan V.",
        image: "https://i.pravatar.cc/150?img=68",
        tag: "90 Days Transform",
        text: "They don't just sell memberships, they sell results. The accountability kept me going perfectly.",
        featured: false
    },
    {
        id: 4,
        name: "Anjali M.",
        image: "https://i.pravatar.cc/150?img=44",
        tag: "Fat Loss Focus",
        text: "Cleanest equipment, incredible energy. The structured approach finally helped me break my plateau.",
        featured: false
    }
]

const videoTestimonials = [
    {
        id: "vid-1",
        title: "Aman's 90 Day Journey",
        thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: "vid-2",
        title: "How Priya Lost 15kg",
        thumbnail: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop"
    }
]

const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
}

const itemVariant: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
}

export function Testimonials() {
    const [activeVideo, setActiveVideo] = useState<string | null>(null)

    return (
        <section className="w-full py-24 bg-background relative overflow-hidden" id="testimonials">
            {/* Background Atmosphere */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] -z-10 pointer-events-none" />

            {/* Trust Reinforcement Strip (Top) */}
            <div className="w-full border-y border-white/5 bg-white/5 backdrop-blur-sm py-4 mb-20">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 text-sm md:text-base font-medium text-white/70">
                        <span className="flex items-center gap-2"><CheckCircle2 size={18} className="text-primary" /> 500+ Transformations</span>
                        <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-white/20" />
                        <span className="flex items-center gap-2"><CheckCircle2 size={18} className="text-primary" /> Certified Trainers</span>
                        <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-white/20" />
                        <span className="flex items-center gap-2"><CheckCircle2 size={18} className="text-primary" /> Personalized Plans</span>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">

                {/* Section Header */}
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 space-y-4">
                    {/* Trust Banner */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3 glass-dark border-white/10 px-5 py-2.5 rounded-full mb-2"
                    >
                        <div className="flex gap-1 text-yellow-400">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                        </div>
                        <span className="text-white font-medium text-sm border-l border-white/20 pl-3">
                            4.6/5 Rating from <span className="text-primary font-bold">70+ Members</span>
                        </span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight"
                    >
                        What Our <span className="text-primary text-glow">Members Say</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-white/60 text-lg max-w-2xl mx-auto"
                    >
                        Don't just take our word for it. Listen to the men and women who accepted the challenge and radically transformed their lives.
                    </motion.p>
                </div>

                {/* Text Testimonials Horizontal / Grid Layout */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {textTestimonials.map((testimonial) => (
                        <motion.div
                            key={testimonial.id}
                            variants={itemVariant}
                            className={`flex flex-col glass-dark border-white/5 p-6 rounded-2xl relative group transition-all duration-300 hover:-translate-y-2
                ${testimonial.featured ? "lg:col-span-2 border-primary/30 shadow-[0_0_30px_rgba(59,130,246,0.1)] lg:scale-105 z-10 hover:border-primary/60 hover:shadow-[0_0_40px_rgba(59,130,246,0.2)]" : "hover:border-white/20"}
              `}
                        >
                            {/* Rating & Tag */}
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex gap-1 text-accent">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                                </div>
                                <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${testimonial.featured ? "bg-primary/20 text-primary" : "bg-white/10 text-white/70"}`}>
                                    {testimonial.tag}
                                </span>
                            </div>

                            {/* Quote */}
                            <p className={`italic text-white/90 mb-8 flex-1 ${testimonial.featured ? "text-lg md:text-xl font-medium" : "text-sm md:text-base"}`}>
                                "{testimonial.text}"
                            </p>

                            {/* User Profile */}
                            <div className="flex items-center gap-4 mt-auto">
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className={`rounded-full object-cover border-2 ${testimonial.featured ? "w-14 h-14 border-primary" : "w-10 h-10 border-white/20"}`}
                                    loading="lazy"
                                />
                                <div>
                                    <h4 className="font-bold text-white tracking-wide">{testimonial.name}</h4>
                                    <p className="text-xs text-white/50">Verified Member</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Video Testimonials Section (HIGH IMPACT) */}
                <div className="mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex justify-between items-end mb-8"
                    >
                        <div>
                            <h3 className="text-2xl font-heading font-bold text-white mb-2">Watch Their Stories</h3>
                            <p className="text-white/60 text-sm">Real journeys captured on film.</p>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {videoTestimonials.map((vid, idx) => (
                            <motion.div
                                key={vid.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer border border-white/10 glass hover:border-primary/50 transition-colors duration-300"
                                onClick={() => setActiveVideo(vid.id)}
                            >
                                {/* Thumbnail */}
                                <img
                                    src={vid.thumbnail}
                                    alt={vid.title}
                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    loading="lazy"
                                />

                                {/* Overlays */}
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />
                                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/90 to-transparent" />

                                {/* Play Button */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-16 h-16 rounded-full glass-dark border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:border-primary transition-all duration-300 shadow-[0_0_30px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                                        <Play size={24} className="text-white ml-1 group-hover:text-primary transition-colors" fill="currentColor" />
                                    </div>
                                </div>

                                {/* Title */}
                                <div className="absolute bottom-6 left-6 right-6">
                                    <h4 className="text-white font-bold text-lg">{vid.title}</h4>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Global CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center justify-center text-center max-w-2xl mx-auto"
                >
                    <Button size="lg" className="px-10 h-14 text-base relative overflow-hidden group mb-4">
                        <span className="relative z-10 flex items-center gap-2">
                            Start Your Transformation Today <span className="group-hover:translate-x-1 transition-transform">→</span>
                        </span>
                        <span className="absolute inset-0 bg-linear-to-r from-primary/0 via-white/20 to-primary/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                    </Button>
                    <p className="text-white/50 text-sm font-medium">Join hundreds of members who changed their lives in Noida.</p>
                </motion.div>

            </div>

            {/* Basic Video Modal (Simulation) */}
            {activeVideo && (
                <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6">
                    <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={() => setActiveVideo(null)} />
                    <div className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                        {/* Close btn */}
                        <button
                            onClick={() => setActiveVideo(null)}
                            className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-white/10 rounded-full flex items-center justify-center text-white transition-colors"
                        >
                            ✕
                        </button>
                        {/* Simulated Video Player */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                            <Play size={48} className="text-white/20 animate-pulse" />
                            <p className="text-white/50 font-medium">Video player integration goes here</p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}
