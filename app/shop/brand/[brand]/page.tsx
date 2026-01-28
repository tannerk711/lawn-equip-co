import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, BadgeCheck } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { getProductsByBrand } from "@/lib/products";
import { BRANDS } from "@/lib/constants";

interface BrandPageProps {
  params: Promise<{ brand: string }>;
}

const BRAND_DESCRIPTIONS: Record<string, { tagline: string; description: string }> = {
  toro: {
    tagline: "Count on it.",
    description:
      "Toro has been a trusted name in outdoor power equipment for over 100 years. From homeowner mowers to professional-grade commercial equipment, Toro delivers reliable performance and innovative features.",
  },
  hustler: {
    tagline: "The Original.",
    description:
      "Hustler invented the first zero-turn mower in 1964 and continues to lead the industry with powerful, durable commercial equipment. Built for professionals who demand the best.",
  },
  walker: {
    tagline: "The Definition of Versatility.",
    description:
      "Walker Mowers are known for their exceptional quality, out-front deck design, and grass handling systems. The choice of professional landscapers who care about cut quality.",
  },
  echo: {
    tagline: "Powerful Solutions.",
    description:
      "ECHO outdoor power equipment is built for professionals and homeowners who demand commercial-grade performance. Known for exceptional durability and industry-leading warranties.",
  },
};

export async function generateStaticParams() {
  return BRANDS.map((brand) => ({
    brand: brand.slug,
  }));
}

export async function generateMetadata({ params }: BrandPageProps): Promise<Metadata> {
  const { brand: brandSlug } = await params;
  const brand = BRANDS.find((b) => b.slug === brandSlug);

  if (!brand) {
    return { title: "Brand Not Found" };
  }

  return {
    title: `${brand.name} Equipment`,
    description: `Shop ${brand.name} lawn equipment at Lawn Equipment Company. Authorized ${brand.name} dealer in Boise, ID. Full selection of mowers, trimmers, and outdoor power equipment.`,
  };
}

export default async function BrandPage({ params }: BrandPageProps) {
  const { brand: brandSlug } = await params;
  const brand = BRANDS.find((b) => b.slug === brandSlug);

  if (!brand) {
    notFound();
  }

  const products = getProductsByBrand(brand.name);
  const brandInfo = BRAND_DESCRIPTIONS[brandSlug];

  return (
    <>
      {/* Breadcrumbs */}
      <nav className="bg-gray-50 py-3 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link href="/" className="text-gray-500 hover:text-brand-green">
                Home
              </Link>
            </li>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <li>
              <Link href="/shop" className="text-gray-500 hover:text-brand-green">
                Shop
              </Link>
            </li>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <li className="text-gray-900 font-medium">{brand.name}</li>
          </ol>
        </div>
      </nav>

      {/* Brand Hero */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                {brand.name} Equipment
              </h1>
              {brandInfo && (
                <p className="text-xl text-brand-green font-medium mb-4">
                  {brandInfo.tagline}
                </p>
              )}
              {brandInfo && (
                <p className="text-lg text-gray-600 max-w-2xl">{brandInfo.description}</p>
              )}
            </div>

            {/* Authorized Dealer Badge */}
            <div className="flex items-center gap-2 bg-white border-2 border-brand-green rounded-lg px-4 py-3 self-start">
              <BadgeCheck className="w-6 h-6 text-brand-green" />
              <span className="font-semibold text-brand-green">
                Authorized {brand.name} Dealer
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gray-600 mb-6">
            Showing <span className="font-semibold">{products.length}</span> {brand.name}{" "}
            products
          </p>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-xl">
              <p className="text-gray-600">
                No {brand.name} products currently available online.
              </p>
              <p className="text-gray-500 text-sm mt-2">
                Call us for our full {brand.name} inventory.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Other Brands */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Browse Other Brands
          </h2>
          <div className="flex flex-wrap gap-4">
            {BRANDS.filter((b) => b.slug !== brandSlug).map((b) => (
              <Link
                key={b.slug}
                href={`/shop/brand/${b.slug}`}
                className="px-6 py-3 bg-white border border-gray-200 rounded-lg font-semibold text-gray-700 hover:border-brand-green hover:text-brand-green transition-all"
              >
                {b.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-brand-green text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Looking for a Specific {brand.name} Model?
          </h2>
          <p className="text-lg text-white/90 mb-6">
            We can order any {brand.name} product. Call us to check availability and pricing.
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
