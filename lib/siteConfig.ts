// ─────────────────────────────────────────────────────────────
//  FEAST & CO — SITE CONFIG
//  Edit this file to rebrand the entire site for a new client.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  // ── Brand ──────────────────────────────────────────────────
  name:        "Feast & Co",
  tagline:     "Crafting Unforgettable Dining Experiences",
  description: "Award-winning catering for weddings, corporate events, private parties, and galas.",

  // ── Contact ────────────────────────────────────────────────
  phone:   "(212) 555-0184",
  email:   "hello@feastandco.com",
  address: "142 Grand Avenue, Suite 300, New York, NY 10013",

  // ── Hours ──────────────────────────────────────────────────
  hours: {
    weekday: "Mon – Fri: 9:00am – 6:00pm",
    weekend: "Sat: 10:00am – 4:00pm",
  },

  // ── Social ─────────────────────────────────────────────────
  social: {
    instagram: "https://instagram.com/feastandco",
    facebook:  "https://facebook.com/feastandco",
    pinterest: "https://pinterest.com/feastandco",
  },

  // ── Email (set in .env.local) ───────────────────────────────
  notifyEmail: process.env.NOTIFY_EMAIL!,
  fromEmail:   process.env.FROM_EMAIL!,

  // ── SEO ────────────────────────────────────────────────────
  seo: {
    title:       "Feast & Co — Award-Winning Catering",
    description: "Crafting unforgettable dining experiences for weddings, corporate events, private parties, and galas.",
    url:         "https://feastandco.com",
    ogImage:     "/og-image.jpg",
  },
}