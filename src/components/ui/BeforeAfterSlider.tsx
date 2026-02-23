"use client"

import { useState } from "react"
import { ArrowLeftRight } from "lucide-react"

interface BeforeAfterSliderProps {
    beforeImage: string
    afterImage: string
}

export function BeforeAfterSlider({ beforeImage, afterImage }: BeforeAfterSliderProps) {
    const [sliderPosition, setSliderPosition] = useState(50)

    return (
        <div className="relative w-full aspect-4/5 overflow-hidden group select-none">
            {/* After Image (Background) */}
            <img
                src={afterImage}
                alt="After transformation"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
                draggable="false"
            />

            {/* Before Image (Foreground masking) */}
            <div
                className="absolute inset-0 w-full h-full before-image-container"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
                <img
                    src={beforeImage}
                    alt="Before transformation"
                    className="absolute inset-0 w-full h-full object-cover max-w-none"
                    loading="lazy"
                    draggable="false"
                />
                {/* Before Label */}
                <div className="absolute top-4 left-4 glass bg-black/40 px-3 py-1 rounded-full text-[10px] font-bold text-white tracking-widest z-10 transition-opacity">
                    BEFORE
                </div>
            </div>

            {/* After Label (Hidden when slider overwrites it) */}
            <div
                className="absolute top-4 right-4 glass bg-primary/40 px-3 py-1 rounded-full text-[10px] font-bold text-white tracking-widest z-10 transition-opacity"
                style={{ opacity: sliderPosition > 80 ? 0 : 1 }}
            >
                AFTER
            </div>

            {/* Slider Thumb line */}
            <div
                className="absolute top-0 bottom-0 w-0.5 bg-white cursor-ew-resize z-20 pointer-events-none group-hover:bg-primary transition-colors"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white text-black rounded-full flex items-center justify-center shadow-lg cursor-ew-resize ring-4 ring-white/20">
                    <ArrowLeftRight size={14} className="text-black" />
                </div>
            </div>

            {/* Invisible input range for accessible, perfect dragging */}
            <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                aria-label="Drag to compare before and after images"
            />
        </div>
    )
}
