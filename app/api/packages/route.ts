import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ packages, addOns })
}

const packages = [
  {
    id: 'silver', name: 'Silver', price: 45, unit: 'per person',
    guests: 'Up to 50 guests', featured: false,
    desc: 'A beautifully executed experience for intimate gatherings.',
    features: [
      '3-Course plated dinner',
      'White linen tablecloths and napkins',
      '2 professional wait staff',
      '4 hours of on-site service',
      'Dietary & allergen accommodations',
      'Post-event cleanup',
    ],
  },
  {
    id: 'gold', name: 'Gold', price: 75, unit: 'per person',
    guests: 'Up to 150 guests', featured: true,
    desc: 'Our most-requested package — full-service, every detail handled.',
    features: [
      '5-Course plated dinner with amuse-bouche',
      'Full linen & decor coordination',
      'Dedicated event manager on-site',
      'Bar setup, service & bartenders',
      '6 hours of on-site service',
      'Pre-event menu tasting session',
      'Custom menu design with Chef consultation',
      'Dietary & allergen accommodations',
    ],
  },
  {
    id: 'platinum', name: 'Platinum', price: null, unit: 'custom pricing',
    guests: '500+ guests', featured: false,
    desc: 'A fully bespoke, white-glove experience. Every detail custom-designed.',
    features: [
      'Fully custom multi-course menu',
      'Premium bar program & sommelier',
      'Floral & decor coordination',
      'Day-of coordinator',
      'Unlimited service duration',
      'Multiple pre-event tastings',
      'Live cooking stations available',
      'White-glove staffing ratios',
    ],
  },
]

const addOns = [
  { id: 'champagne',  name: 'Champagne Toast',       price: '$8/person',       desc: 'Premium sparkling service for all guests at the toast moment.' },
  { id: 'carving',    name: 'Live Carving Station',   price: '$450',            desc: 'A theatric, interactive carving station staffed by a dedicated chef.' },
  { id: 'hors',       name: "Passed Hors d'Oeuvres", price: '$18/person',      desc: 'Butler-passed selection of 4 seasonal bites during cocktail hour.' },
  { id: 'cake',       name: 'Custom Wedding Cake',    price: 'From $650',       desc: 'Hand-crafted tiered cake designed with our pastry chef.' },
  { id: 'florals',    name: 'Floral Centerpieces',    price: 'From $120/table', desc: 'Seasonal arrangements coordinated with your color palette.' },
  { id: 'photobooth', name: 'Photo Booth Station',    price: '$800',            desc: 'Styled, staffed booth with unlimited prints and digital gallery.' },
]