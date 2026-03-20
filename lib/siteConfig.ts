// ─────────────────────────────────────────────────────────────
//  SITE CONFIG — Edit this file to fully customize the site.
//  Every section, photo, color, and piece of copy lives here.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {

  // ── Brand ──────────────────────────────────────────────────
  name:        "Feast & Co",
  tagline:     "Crafting Unforgettable Dining Experiences",
  description: "Award-winning catering for weddings, corporate events, private parties, and galas.",

  // ── Logo ───────────────────────────────────────────────────
  // Set logoImage to a path in /public (e.g. "/logo.png") to use an image logo.
  // If null, the site will render the text name instead.
  logo: {
    image:     null as string | null,   // e.g. "/logo.png"
    width:     160,                     // px
    height:    48,                      // px
    altText:   "Feast & Co Logo",
  },

  // ── Contact ────────────────────────────────────────────────
  phone:   "(212) 555-0184",
  email:   "hello@feastandco.com",
  address: "142 Grand Avenue, Suite 300, New York, NY 10013",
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

  // ── Hero Section ───────────────────────────────────────────
  hero: {
    // Path to image in /public folder. Use null to fall back to the dark gradient.
    backgroundImage: "https://images.unsplash.com/photo-1740047602722-b4993b79e4b7?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb",
    eyebrow:         "Award-Winning Catering",
    headline:        "Crafting Unforgettable\nDining Experiences",
    subheadline:     "Weddings · Corporate Events · Private Parties · Galas",
    primaryCTA: {
      label: "Explore Packages",
      href:  "/packages",
    },
    secondaryCTA: {
      label: "Plan Your Event",
      href:  "/contact",
    },
  },

  // ── What We Do Cards ───────────────────────────────────────
  eventTypes: [
    {
      number: "01",
      title:  "Weddings",
      desc:   "From intimate garden ceremonies to grand ballroom receptions, tailored to your love story.",
      // Optional card image. If null, the numbered card style is used.
      image:  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=photos-by-lanty-O38Id_cyV4M-unsplash.jpg",  // e.g. "/events/weddings.jpg"
    },
    {
      number: "02",
      title:  "Corporate Events",
      desc:   "Impress clients and reward teams with elevated service and refined menus.",
      image:  "https://images.unsplash.com/photo-1773409414133-9c5d141cb4c5?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=seungmin-yoon-xt3SrR5oJbI-unsplash.jpg",
    },
    {
      number: "03",
      title:  "Private Parties",
      desc:   "Birthdays, anniversaries, intimate dinners — celebrate life's milestones.",
      image:  "https://images.unsplash.com/photo-1768508663476-66c16cd52c7d?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=filip-rankovic-grobgaard-O_9tnCkKwX4-unsplash.jpg",
    },
    {
      number: "04",
      title:  "Galas & Fundraisers",
      desc:   "Sophisticated plated service and full bar packages for your premier events.",
      image:  "https://images.unsplash.com/photo-1713804459707-9c0900119aa7?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=martin-baron-v-QxPxRhTQg-unsplash.jpg",
    },
  ],

  // ── Packages ───────────────────────────────────────────────
  packages: [
    {
      id:       "silver",
      name:     "Silver",
      price:    "$45",
      unit:     "per person",
      guests:   "Up to 50 guests",
      featured: false,
      desc:     "A beautifully executed experience for intimate gatherings.",
      features: [
        "3-Course plated dinner",
        "White linen tablecloths and napkins",
        "2 professional wait staff",
        "4 hours of on-site service",
        "Dietary & allergen accommodations",
        "Post-event cleanup",
      ],
    },
    {
      id:       "gold",
      name:     "Gold",
      price:    "$75",
      unit:     "per person",
      guests:   "Up to 150 guests",
      featured: true,
      desc:     "Our most-requested package — full-service, every detail handled.",
      features: [
        "5-Course plated dinner with amuse-bouche",
        "Full linen & decor coordination",
        "Dedicated event manager on-site",
        "Bar setup, service & bartenders",
        "6 hours of on-site service",
        "Pre-event menu tasting session",
        "Custom menu design with Chef consultation",
        "Dietary & allergen accommodations",
      ],
    },
    {
      id:       "platinum",
      name:     "Platinum",
      price:    "Custom",
      unit:     "pricing",
      guests:   "500+ guests",
      featured: false,
      desc:     "A fully bespoke, white-glove experience. Every detail custom-designed.",
      features: [
        "Fully custom multi-course menu",
        "Premium bar program & sommelier",
        "Floral & decor coordination",
        "Day-of coordinator",
        "Unlimited service duration",
        "Multiple pre-event tastings",
        "Live cooking stations available",
        "White-glove staffing ratios",
      ],
    },
  ],

  // ── Add-Ons ────────────────────────────────────────────────
  addOns: [
    { name: "Champagne Toast",       price: "$8/person",       desc: "Premium sparkling service for all guests at the toast moment." },
    { name: "Live Carving Station",  price: "$450",            desc: "A theatric, interactive carving station staffed by a dedicated chef." },
    { name: "Passed Hors d'Oeuvres", price: "$18/person",      desc: "Butler-passed selection of 4 seasonal bites during cocktail hour." },
    { name: "Custom Wedding Cake",   price: "From $650",       desc: "Hand-crafted tiered cake designed with our pastry chef." },
    { name: "Floral Centerpieces",   price: "From $120/table", desc: "Seasonal arrangements coordinated with your color palette." },
    { name: "Photo Booth Station",   price: "$800",            desc: "Styled, staffed booth with unlimited prints and digital gallery." },
  ],

  // ── Our Story (About Strip on Home + Full About Page) ──────
  about: {
    eyebrow:   "Our Story",
    headline:  "Passion on Every Plate",
    // Main image shown beside the story text. null = placeholder block.
    image:     "https://images.unsplash.com/photo-1620641606872-f9641b65adab?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=charanjeet-dhiman-12xmsDaAO6I-unsplash.jpg",
    imageAlt:  "Chef Margaux Laurent in the kitchen",
    paragraphs: [
      "Founded in 2008 by Executive Chef Margaux Laurent, Feast & Co was born from a simple belief — extraordinary food, presented beautifully and served with warmth, transforms any gathering into a memory.",
      "We remain a boutique operation by choice — because the most meaningful experiences are built on personal attention, honest ingredients, and genuine craft.",
    ],
    stats: [
      { number: "500+", label: "Events Catered" },
      { number: "15",   label: "Years of Excellence" },
      { number: "98%",  label: "Client Satisfaction" },
    ],
    cta: { label: "Learn Our Story", href: "/about" },
  },

  // ── Team ───────────────────────────────────────────────────
  team: [
    {
      name:     "Margaux Laurent",
      role:     "Executive Chef & Founder",
      image:    null as string | null,  // e.g. "/team/margaux.jpg"
      initials: "ML",
      color:    "#C8A96E",
    },
    {
      name:     "Daniel Rousseau",
      role:     "Culinary Director",
      image:    null as string | null,
      initials: "DR",
      color:    "#8B9E7A",
    },
    {
      name:     "Isabelle Chen",
      role:     "Head of Events",
      image:    null as string | null,
      initials: "IC",
      color:    "#6B8CAE",
    },
    {
      name:     "Marcus Oyelaran",
      role:     "Pastry Chef",
      image:    null as string | null,
      initials: "MO",
      color:    "#B87333",
    },
  ],

  // ── Client Stories / Testimonials ──────────────────────────
  testimonials: [
    {
      quote:  "Feast & Co transformed our wedding reception into an evening we will cherish forever. Every plate was perfection.",
      name:   "Sophia & James Harrington",
      event:  "Wedding — The Plaza",
      // Optional headshot. null = initials circle.
      image:  null as string | null,  // e.g. "/testimonials/sophia.jpg"
    },
    {
      quote:  "Our annual gala has never received more compliments. The service was impeccable and the food extraordinary.",
      name:   "Catherine Moore",
      event:  "Gala — Metropolitan Museum",
      image:  null as string | null,
    },
    {
      quote:  "We trust Feast & Co for every executive dinner. They understand discretion, quality, and timing.",
      name:   "David Park",
      event:  "Corporate — Goldman Sachs",
      image:  null as string | null,
    },
  ],

  // ── Gallery ────────────────────────────────────────────────
  // category must be one of: "Weddings" | "Corporate" | "Private" | "Galas"
  // image: path in /public. null = colored placeholder block.
  gallery: [
    { category: "Weddings",  label: "Garden Ceremony Reception",   image: "https://images.unsplash.com/photo-1671575897501-3ef58d2fa401?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=ashe-walker-3_MJ5Sf9_Qg-unsplash.jpg", caption: "The Conservatory — Spring 2024" },
    { category: "Corporate", label: "Annual Executive Dinner",      image: "https://images.unsplash.com/photo-1771154136172-0633db70b7dc?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=haim-charbit-LtXuU8nyQpY-unsplash.jpg", caption: "Four Seasons Midtown — Fall 2024" },
    { category: "Galas",     label: "Charity Gala — Black Tie",     image: "https://images.unsplash.com/photo-1590898346153-6da9cef62d18?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=carlos-aranda-bxZCvuj9Mi8-unsplash.jpg", caption: "Metropolitan Museum — Winter 2023" },
    { category: "Private",   label: "Intimate Birthday Dinner",     image: "https://images.unsplash.com/photo-1575469503114-6ce5ae5dcdf5?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=sylvester-mambwe-FrESnzTxZxQ-unsplash.jpg", caption: "Private Residence — Summer 2024" },
    { category: "Weddings",  label: "Rooftop Wedding Reception",    image: "https://images.unsplash.com/photo-1751163781124-85bd6628de1e?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=aedrian-salazar-9JWdVc7DIZY-unsplash.jpg", caption: "The High Line Hotel — Summer 2024" },
    { category: "Corporate", label: "Product Launch Cocktail Hour", image: "https://images.unsplash.com/photo-1768508663901-c448635b5c94?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=filip-rankovic-grobgaard-0qH2YwTwSao-unsplash.jpg", caption: "Soho House NYC — Spring 2024" },
    { category: "Private",   label: "Anniversary Celebration",      image: "https://images.unsplash.com/photo-1614706250649-b5ccfc837688?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=the-storyteller-agency-co-97QhpsWNnCE-unsplash.jpg", caption: "Private Estate — Fall 2023" },
    { category: "Galas",     label: "Art Foundation Fundraiser",    image: "https://images.unsplash.com/photo-1740047602722-b4993b79e4b7?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=alexandra-bellanger-dHeKcZ0a-xY-unsplash.jpg", caption: "The Whitney — Spring 2023" },
    { category: "Weddings",  label: "Vineyard Wedding Dinner",      image: "https://images.unsplash.com/photo-1646296568685-96921900f23a?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=alena-torgonskaya-GdKIfczQGPs-unsplash.jpg", caption: "North Fork Estate — Fall 2024" },
    { category: "Corporate", label: "Board Retreat Luncheon",       image: "https://images.unsplash.com/photo-1768508663341-ed48fd1e69d8?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=filip-rankovic-grobgaard-OOlgnLwkfZ8-unsplash.jpg", caption: "Greenwich Country Club — Summer 2024" },
    { category: "Private",   label: "Holiday Dinner Party",         image: "https://images.unsplash.com/photo-1545873957-aa9772a5cf15?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=nicholas-goh-4kWwODr5eus-unsplash.jpg", caption: "Upper East Side — Winter 2023" },
    { category: "Galas",     label: "Hospital Foundation Gala",     image: "https://images.unsplash.com/photo-1618887485854-ae16355bafe8?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=patrick-ho-inm2EZhWS4Q-unsplash.jpg", caption: "The Plaza — Winter 2024" },
  ],

  // ── Contact Page ───────────────────────────────────────────
  contact: {
    eyebrow:     "Let's Begin",
    headline:    "Plan Your Event With Us",
    subheadline: "Tell us about your vision. We'll respond within 24 hours with a tailored proposal.",
    // Optional map embed URL (Google Maps embed src). null = placeholder block.
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18...",
    // e.g. "https://www.google.com/maps/embed?pb=!1m18..."
    responseTime: "We respond to all inquiries within 24 hours. Your information is never shared.",
  },
}