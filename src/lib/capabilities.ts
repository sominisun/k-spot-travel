import "server-only";

export const SITE_CAPABILITIES = {
  chatbotMode: process.env.ANTHROPIC_API_KEY ? "ai-assisted" : "editorial-search",
  chatFeedback: Boolean(process.env.DISCORD_WEBHOOK_URL),
  contactForm: Boolean(
    process.env.DISCORD_WEBHOOK_URL ||
      (process.env.RESEND_API_KEY && process.env.CONTACT_FORWARD_EMAIL),
  ),
  discord: Boolean(process.env.NEXT_PUBLIC_DISCORD_INVITE),
  newsletter: Boolean(process.env.RESEND_API_KEY && process.env.RESEND_AUDIENCE_ID),
  tripEditionCheckout: Boolean(
    process.env.CREEM_API_KEY &&
      process.env.CREEM_EDITION_PRODUCT_ID &&
      process.env.EDITION_ACCESS_SECRET,
  ),
} as const;
