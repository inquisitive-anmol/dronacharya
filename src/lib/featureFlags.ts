// Centralized Feature Flags based on Environment Variables
// Next.js exposes environment variables prefixed with NEXT_PUBLIC_ to the browser.
// Fallback is true for development if not explicitly set, but in production, they should be set.

export const FEATURE_FLAGS = {
    // Booking Section
    ENABLE_BOOKING_FORM: process.env.NEXT_PUBLIC_ENABLE_BOOKING_FORM === "true" || process.env.NEXT_PUBLIC_ENABLE_BOOKING_FORM === undefined,

    // Floating Actions
    ENABLE_WHATSAPP_CTA: process.env.NEXT_PUBLIC_ENABLE_WHATSAPP_CTA === "true" || process.env.NEXT_PUBLIC_ENABLE_WHATSAPP_CTA === undefined,

    // Marketing & Popups
    ENABLE_EXIT_INTENT: process.env.NEXT_PUBLIC_ENABLE_EXIT_INTENT === "true" || process.env.NEXT_PUBLIC_ENABLE_EXIT_INTENT === undefined,

    // Backend Integrations (Simulated here)
    ENABLE_EMAIL_AUTOMATION: process.env.NEXT_PUBLIC_ENABLE_EMAIL_AUTOMATION === "true" || process.env.NEXT_PUBLIC_ENABLE_EMAIL_AUTOMATION === undefined,
};
