import Link from "next/link";
import { BRANDS } from "@/lib/constants";

export function BrandsSection() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900">
            Authorized Dealer For
          </h2>
        </div>

        {/* Brands Row */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 max-w-4xl mx-auto">
          {BRANDS.map((brand) => (
            <Link
              key={brand.slug}
              href={`/shop/${brand.slug}`}
              className="group"
            >
              <div className="px-8 py-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all border border-gray-100 group-hover:border-brand-green">
                <span className="text-2xl md:text-3xl font-bold text-gray-800 group-hover:text-brand-green transition-colors">
                  {brand.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
