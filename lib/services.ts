export interface Service {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  startingPrice: number | null;
  priceNote?: string;
  turnaround: string;
  icon: string;
  features: string[];
  faqs: { question: string; answer: string }[];
}

export const SERVICES: Service[] = [
  {
    id: "blade-sharpening",
    name: "Blade Sharpening",
    slug: "blade-sharpening",
    shortDescription: "Professional blade sharpening for mowers, trimmers, and more.",
    fullDescription: "Keep your equipment performing at its best with professional blade sharpening. We sharpen mower blades, hedge trimmers, chainsaw chains, and more to ensure clean, efficient cuts every time.",
    startingPrice: 15,
    priceNote: "per blade",
    turnaround: "Same-day available",
    icon: "Scissors",
    features: ["Mower blades", "Hedge trimmer blades", "Chainsaw chains", "Precision balancing included"],
    faqs: [
      { question: "How often should I sharpen mower blades?", answer: "We recommend sharpening every 20-25 hours of use, or at least twice per mowing season." },
      { question: "Do you balance blades after sharpening?", answer: "Yes, all blades are balanced after sharpening to prevent vibration and uneven wear." }
    ]
  },
  {
    id: "seasonal-tune-ups",
    name: "Seasonal Tune-Ups",
    slug: "seasonal-tune-ups",
    shortDescription: "Get your equipment ready for the season ahead.",
    fullDescription: "Regular seasonal tune-ups keep your equipment performing at its best year-round. Our service includes oil change, spark plug replacement, air filter service, and full inspection.",
    startingPrice: 89,
    turnaround: "2-3 business days",
    icon: "Settings",
    features: ["Oil change", "Spark plug replacement", "Air filter cleaning/replacement", "Blade inspection", "Full safety check"],
    faqs: [
      { question: "When should I get a tune-up?", answer: "We recommend a tune-up at the start of each mowing season and before winter storage." },
      { question: "What's included in a tune-up?", answer: "Oil change, new spark plug, air filter service, blade inspection, and a complete equipment check." }
    ]
  },
  {
    id: "small-engine-repair",
    name: "Small Engine Repair",
    slug: "small-engine-repair",
    shortDescription: "Full-service repair for all small engine equipment.",
    fullDescription: "We offer comprehensive small engine repair for lawn mowers, snow blowers, generators, trimmers, and more. From carburetor cleaning to complete rebuilds.",
    startingPrice: null,
    priceNote: "Free diagnostic",
    turnaround: "Varies by repair",
    icon: "Wrench",
    features: ["Carburetor cleaning & rebuild", "Belt & pulley replacement", "Engine diagnostics", "Starter repair", "Full engine rebuilds"],
    faqs: [
      { question: "Do you charge for diagnostics?", answer: "We offer free basic diagnostics. Complex issues may require a diagnostic fee that's applied to your repair." },
      { question: "What brands do you repair?", answer: "We service all major brands including Honda, Briggs & Stratton, Kohler, Kawasaki, and more." }
    ]
  },
  {
    id: "warranty-service",
    name: "Warranty Service",
    slug: "warranty-service",
    shortDescription: "Authorized warranty repair for Toro, Hustler, Walker, and Echo.",
    fullDescription: "As an authorized dealer, we handle warranty repairs for Toro, Hustler, Walker, and Echo equipment. Hassle-free claims processing with OEM parts.",
    startingPrice: null,
    turnaround: "Varies by parts availability",
    icon: "Shield",
    features: ["Authorized service center", "Hassle-free claims", "OEM parts only", "Full documentation provided"],
    faqs: [
      { question: "How do I know if my equipment is under warranty?", answer: "Bring your equipment and proof of purchase. We'll verify warranty status and handle all paperwork." },
      { question: "Do I need the original receipt?", answer: "Original proof of purchase helps, but we can often verify warranty through serial numbers." }
    ]
  }
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find(service => service.slug === slug);
}

export function getRelatedServices(currentSlug: string): Service[] {
  return SERVICES.filter(service => service.slug !== currentSlug);
}
