"use client"

import { motion } from "framer-motion"
import { FEATURE_FLAGS } from "@/lib/featureFlags"
import { MessageCircle } from "lucide-react"

export function WhatsAppCTA() {
    if (!FEATURE_FLAGS.ENABLE_WHATSAPP_CTA) {
        return null;
    }

    const handleWhatsAppClick = () => {
        const phoneNumber = "919876543210" // Example number, replace with actual
        const message = encodeURIComponent("Hi, I want to book a free trial at Dronacharya Gym")
        const url = `https://wa.me/${phoneNumber}?text=${message}`
        window.open(url, "_blank", "noopener,noreferrer")
    }

    return (
        <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
            onClick={handleWhatsAppClick}
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-[0_4px_30px_rgba(37,211,102,0.4)] hover:shadow-[0_4px_40px_rgba(37,211,102,0.6)] hover:scale-110 active:scale-95 transition-all group overflow-hidden"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle size={28} className="fill-current" />

            {/* Hover Pulse Effect */}
            <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:animate-ping duration-1000" />
        </motion.button>
    )
}
