export const COMPANY = {
  name: "Lawn Equipment Company",
  tagline: "Idaho's Trusted Mower Experts Since 2006",
  phone: "(208) 898-0539",
  phoneRaw: "2088980539",
  address: {
    street: "11000 W Fairview Ave",
    city: "Boise",
    state: "ID",
    zip: "83713",
    full: "11000 W Fairview Ave, Boise, ID 83713"
  },
  hours: {
    weekdays: "Monday - Friday: 8:00 AM - 5:00 PM",
    saturday: "Saturday: 9:00 AM - 1:00 PM",
    sunday: "Sunday: Closed"
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61551566025089",
    instagram: "https://www.instagram.com/lawnequipcompany/"
  },
  established: 2006,
  coordinates: { lat: 43.6203102, lng: -116.3198781 }
} as const;

export const BRANDS = [
  { name: "Toro", slug: "toro" },
  { name: "Hustler", slug: "hustler" },
  { name: "Walker", slug: "walker" },
  { name: "Echo", slug: "echo" }
] as const;

export const SERVICE_AREAS = [
  { name: "Boise", slug: "boise", distance: "0 min" },
  { name: "Meridian", slug: "meridian", distance: "15 min" },
  { name: "Nampa", slug: "nampa", distance: "25 min" },
  { name: "Caldwell", slug: "caldwell", distance: "30 min" },
  { name: "Eagle", slug: "eagle", distance: "20 min" },
  { name: "Kuna", slug: "kuna", distance: "20 min" },
  { name: "Star", slug: "star", distance: "25 min" },
  { name: "Garden City", slug: "garden-city", distance: "10 min" }
] as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop", children: [
    { label: "All Products", href: "/shop" },
    { label: "Zero Turn Mowers", href: "/shop/zero-turn-mowers" },
    { label: "Walk Behind Mowers", href: "/shop/walk-behind-mowers" },
    { label: "Handheld Equipment", href: "/shop/handheld-equipment" }
  ]},
  { label: "Services", href: "/services", children: [
    { label: "All Services", href: "/services" },
    { label: "Blade Sharpening", href: "/services/blade-sharpening" },
    { label: "Tune-Ups", href: "/services/seasonal-tune-ups" },
    { label: "Engine Repair", href: "/services/small-engine-repair" }
  ]},
  { label: "Parts", href: "/parts" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
] as const;
