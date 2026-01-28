"use client";

import Link from "next/link";
import { Phone, Star, Trophy, BadgeCheck, MapPin } from "lucide-react";
import { COMPANY, BRANDS } from "@/lib/constants";

const trustIndicators = [
  { icon: Star, text: "100+ 5-Star Reviews" },
  { icon: Trophy, text: "Since 2006" },
  { icon: BadgeCheck, text: "Authorized Dealer" },
  { icon: MapPin, text: "Locally Owned" },
];

export function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center">
      {/* Background with gradient overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/hero-lawn.jpg')`,
          backgroundColor: '#2E7D32',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-brand-green-dark/95 via-brand-green/85 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl text-center md:text-left">
          {/* Badge */}
          <span className="inline-block bg-brand-green-light text-brand-green text-sm font-semibold px-4 py-2 rounded-full mb-6">
            Boise&apos;s #1 Rated Lawn Equipment Dealer
          </span>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {COMPANY.tagline}
          </h1>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-gray-100 mb-8 max-w-2xl">
            Premium equipment, expert service, and the brands pros trust —{" "}
            {BRANDS.map((b) => b.name).join(", ")}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-8">
            <Link
              href="/shop"
              className="btn-primary text-lg"
            >
              Shop Equipment
            </Link>
            <Link
              href="/contact"
              className="btn-secondary text-lg"
            >
              Get a Quote
            </Link>
          </div>

          {/* Phone Number */}
          <a
            href={`tel:${COMPANY.phoneRaw}`}
            className="inline-flex items-center gap-3 text-2xl md:text-3xl font-bold text-white hover:text-brand-green-light transition-colors"
          >
            <Phone className="w-7 h-7" />
            {COMPANY.phone}
          </a>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6 mt-10">
            {trustIndicators.map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-2 text-white/90 text-sm md:text-base"
              >
                <item.icon className="w-5 h-5 text-accent-orange" />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
