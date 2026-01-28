import Link from "next/link";
import { Product } from "@/lib/products";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const monthlyPayment = product.price ? Math.ceil(product.price / 24) : null;

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden border border-gray-100">
      {/* Product Image */}
      <div className="relative aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200">
        {/* Brand Badge */}
        <Badge className="absolute top-3 left-3 bg-brand-green text-white">
          {product.brand}
        </Badge>

        {/* Placeholder gradient since no actual images */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-gray-400 text-sm">Product Image</span>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Product Name */}
        <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Specs Pills */}
        {product.specs && (
          <div className="flex flex-wrap gap-2 mb-3">
            {product.specs.deckSize && (
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                {product.specs.deckSize} Deck
              </span>
            )}
            {product.specs.hp && (
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                {product.specs.hp} HP
              </span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="mb-3">
          {product.price !== null ? (
            <>
              <p className="text-2xl font-bold text-brand-green">
                ${product.price.toLocaleString()}
              </p>
              {monthlyPayment && (
                <p className="text-sm text-gray-500">
                  As low as ${monthlyPayment}/mo
                </p>
              )}
            </>
          ) : (
            <p className="text-xl font-semibold text-brand-orange">
              Call for Price
            </p>
          )}
        </div>

        {/* In Stock Badge */}
        {product.inStock && (
          <div className="flex items-center gap-1 text-green-600 text-sm mb-4">
            <CheckCircle className="w-4 h-4" />
            <span>In Stock</span>
          </div>
        )}

        {/* View Details Button */}
        <Link href={`/shop/${product.category}/${product.slug}`}>
          <Button className="w-full bg-brand-green hover:bg-brand-green-dark">
            View Details
          </Button>
        </Link>
      </div>
    </div>
  );
}
