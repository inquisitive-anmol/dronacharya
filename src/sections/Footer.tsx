"use client"

import { FEATURE_FLAGS } from "@/lib/featureFlags"
import { MapPin, Phone, Mail, Instagram, Star, MessageCircle } from "lucide-react"

export function Footer() {
    return (
        <footer className="w-full bg-[#080B14] border-t border-white/5 pt-20 pb-10 relative overflow-hidden" id="contact">
            {/* Subtle Background Glow */}
            <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

            <div className="container mx-auto px-4 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

                    {/* Brand Info */}
                    <div className="flex flex-col space-y-6">
                        <h3 className="text-2xl font-heading font-black tracking-tight text-white uppercase italic">
                            Dronacharya<span className="text-primary text-glow">.</span>
                        </h3>
                        <p className="text-white/70 text-sm leading-relaxed max-w-xs font-sans">
                            Transforming bodies. Building confidence. We are Noida's premier destination for serious fitness growth.
                        </p>
                        <div className="flex items-center gap-1.5 text-accent mt-2">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                            <span className="text-white text-xs font-medium ml-2 border-l border-white/20 pl-2">4.6/5 on Google</span>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col space-y-5">
                        <h4 className="text-white font-bold tracking-wide uppercase text-sm mb-2">Quick Links</h4>
                        <ul className="space-y-3">
                            {["Home", "Programs", "Transformations", "Trainers", "Contact"].map((link) => (
                                <li key={link}>
                                    <a href={`#${link.toLowerCase()}`} className="text-white/60 hover:text-white transition-colors text-sm font-medium relative group">
                                        {link}
                                        <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services (SEO Focused) */}
                    <div className="flex flex-col space-y-5">
                        <h4 className="text-white font-bold tracking-wide uppercase text-sm mb-2">Programs</h4>
                        <ul className="space-y-3">
                            {["Fat Loss Program in Noida", "Personal Training in Sector 66", "Muscle Gain Program", "1:1 Fitness Coaching"].map((service) => (
                                <li key={service}>
                                    <a href="#programs" className="text-white/60 hover:text-white transition-colors text-sm font-medium group flex items-center gap-2">
                                        <span className="w-1 h-1 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" /> {service}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-col space-y-5">
                        <h4 className="text-white font-bold tracking-wide uppercase text-sm mb-2">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                                <span className="text-white/60 text-sm leading-relaxed">
                                    Dronacharya The Gym,<br />Sector 66, Noida, UP 201301
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-primary shrink-0" />
                                <a href="tel:+919876543210" className="text-white/60 hover:text-white transition-colors text-sm">+91 98765 43210</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-primary shrink-0" />
                                <a href="mailto:contact@dronacharyagym.in" className="text-white/60 hover:text-white transition-colors text-sm">contact@dronacharyagym.in</a>
                            </li>
                        </ul>

                        {/* Social Links */}
                        <div className="flex items-center gap-4 mt-6">
                            <a href="#" className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white hover:text-primary hover:border-primary/50 transition-all hover:-translate-y-1">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white hover:text-accent hover:border-accent/50 transition-all hover:-translate-y-1">
                                <Star size={18} />
                            </a>
                            {FEATURE_FLAGS.ENABLE_WHATSAPP_CTA && (
                                <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-white hover:text-[#25D366] hover:border-[#25D366]/50 transition-all hover:-translate-y-1">
                                    <MessageCircle size={18} />
                                </a>
                            )}
                        </div>
                    </div>

                </div>

                {/* Google Maps Embed Simulation */}
                <div className="w-full h-48 md:h-64 rounded-2xl glass-dark border border-white/5 overflow-hidden mb-12 relative flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/60 z-10" />
                    <div className="z-20 text-center">
                        <MapPin className="text-white/50 w-8 h-8 mx-auto mb-2" />
                        <p className="text-white/50 text-sm font-medium">Interactive Google Maps Embed Area</p>
                        <p className="text-white/30 text-xs mt-1">Noida, Sector 66</p>
                    </div>
                </div>

                {/* Copyright Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-white/40 text-xs text-center md:text-left">
                        © {new Date().getFullYear()} Dronacharya The Gym. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <a href="#" className="text-white/40 hover:text-white transition-colors text-xs">Privacy Policy</a>
                        <a href="#" className="text-white/40 hover:text-white transition-colors text-xs">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
