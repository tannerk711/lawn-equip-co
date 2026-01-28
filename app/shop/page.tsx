import type { Metadata } from "next";
import { ShopContent } from "@/components/shop/ShopContent";

export const metadata: Metadata = {
  title: "Shop All Equipment",
  description:
    "Shop lawn equipment from Toro, Hustler, Walker & Echo. Zero turn mowers, walk behind mowers, trimmers, blowers & more. Boise's trusted dealer since 2006.",
};

export default function ShopPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Shop All Equipment
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Browse our full selection of professional-grade lawn equipment from the brands you trust.
            In-store pickup available or ask about delivery options.
          </p>
        </div>
      </section>

      {/* Shop Content with Filters */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <ShopContent />
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-brand-green text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Need Help Choosing?
          </h2>
          <p className="text-lg text-white/90 mb-6">
            Our experts are here to help you find the perfect equipment for your needs.
            Call us or stop by our showroom in Boise.
          </p>
          <a
            href="tel:2088980539"
            className="inline-flex items-center gap-2 bg-white text-brand-green px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Call (208) 898-0539
          </a>
        </div>
      </section>
    </>
  );
}
