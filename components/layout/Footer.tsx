import Link from "next/link";
import { Facebook, Instagram, Phone, MapPin, Clock } from "lucide-react";
import { COMPANY, SERVICE_AREAS, BRANDS } from "@/lib/constants";

const quickLinks = [
  { label: "Shop All Products", href: "/shop" },
  { label: "Services", href: "/services" },
  { label: "Parts Request", href: "/parts" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    COMPANY.address.full
  )}`;

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Logo & About */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-bold text-white">
                {COMPANY.name}
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Your trusted source for premium lawn equipment and expert service
              in Boise, Idaho.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href={COMPANY.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-full hover:bg-brand-green transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={COMPANY.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gray-800 rounded-full hover:bg-brand-green transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-brand-green transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Service Areas
            </h3>
            <ul className="space-y-3">
              {SERVICE_AREAS.slice(0, 6).map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/service-areas/${area.slug}`}
                    className="hover:text-brand-green transition-colors"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/service-areas"
                  className="text-brand-green hover:text-green-400 font-medium transition-colors"
                >
                  See All Areas →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-brand-green transition-colors"
                >
                  <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>{COMPANY.address.full}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="flex items-center gap-3 hover:text-brand-green transition-colors"
                >
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <span>{COMPANY.phone}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div className="space-y-1 text-sm">
                    <p>{COMPANY.hours.weekdays}</p>
                    <p>{COMPANY.hours.saturday}</p>
                    <p>{COMPANY.hours.sunday}</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Copyright & Links */}
            <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-gray-500">
              <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
              <div className="flex gap-4">
                <Link
                  href="/privacy"
                  className="hover:text-gray-300 transition-colors"
                >
                  Privacy Policy
                </Link>
                <span className="hidden sm:inline">|</span>
                <Link
                  href="/terms"
                  className="hover:text-gray-300 transition-colors"
                >
                  Terms of Service
                </Link>
              </div>
            </div>

            {/* Brand Logos */}
            <div className="flex items-center gap-6">
              <span className="text-sm text-gray-500">Authorized Dealer:</span>
              <div className="flex items-center gap-4">
                {BRANDS.map((brand) => (
                  <span
                    key={brand.slug}
                    className="text-gray-400 font-semibold text-sm hover:text-white transition-colors"
                    title={brand.name}
                  >
                    {brand.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
