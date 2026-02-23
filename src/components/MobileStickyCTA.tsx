"use client"

import { FEATURE_FLAGS } from "@/lib/featureFlags"
import { Button } from "@/components/ui/Button"

export function MobileStickyCTA() {
    // Hide completely if both Lead Capture options are disabled OR if screen is large
    if (!FEATURE_FLAGS.ENABLE_BOOKING_FORM && !FEATURE_FLAGS.ENABLE_WHATSAPP_CTA) {
        return null;
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 p-4 pb-6 md:hidden z-40 bg-linear-to-t from-background via-background/90 to-transparent pointer-events-none flex justify-center">
            <div className="w-full pointer-events-auto shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
                <a href="#book-trial" className="w-full block">
                    <Button size="lg" className="w-full h-14 text-base relative overflow-hidden group shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            Book Free Trial <span className="text-lg">→</span>
                        </span>
                        <span className="absolute inset-0 bg-linear-to-r from-primary/0 via-white/20 to-primary/0 -translate-x-full animate-[shimmer_2s_infinite]" />
                    </Button>
                </a>
            </div>
        </div>
    )
}
