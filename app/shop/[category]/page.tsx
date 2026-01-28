import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import {
  CATEGORIES,
  getProductsByCategory,
  getCategoryBySlug,
} from "@/lib/products";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    return { title: "Category Not Found" };
  }

  return {
    title: category.name,
    description: `Shop ${category.name.toLowerCase()} at Lawn Equipment Company. ${category.description} Authorized Toro, Hustler, Walker & Echo dealer in Boise, ID.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const products = getProductsByCategory(categorySlug);
  const otherCategories = CATEGORIES.filter((c) => c.slug !== categorySlug);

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
            <li className="text-gray-900 font-medium">{category.name}</li>
          </ol>
        </div>
      </nav>

      {/* Category Hero */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {category.name}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">{category.description}</p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <p className="text-gray-600 mb-6">
            Showing <span className="font-semibold">{products.length}</span> products
          </p>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-xl">
              <p className="text-gray-600">No products available in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Buyer's Guide CTA */}
      <section className="py-12 bg-brand-green-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Not sure which {category.name.toLowerCase().replace(/s$/, "")} is right for you?
          </h2>
          <p className="text-gray-600 mb-6">
            Our experts can help you choose the perfect equipment based on your lawn size,
            terrain, and budget.
          </p>
          <a
            href="tel:2088980539"
            className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-3 rounded-lg font-semibold hover:bg-brand-green-dark transition-colors"
          >
            Talk to an Expert
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Related Categories */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Browse Other Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop/${cat.slug}`}
                className="block p-6 bg-white border border-gray-200 rounded-xl hover:border-brand-green hover:shadow-md transition-all group"
              >
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-brand-green mb-2">
                  {cat.name}
                </h3>
                <p className="text-gray-600 text-sm">{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
