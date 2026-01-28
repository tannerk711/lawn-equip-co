"use client";

import { useState, useMemo } from "react";
import { ALL_PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";
import { ShopFiltersSidebar, ShopFiltersMobile } from "./ShopFilters";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SortOption = "featured" | "price-low" | "price-high";

interface ShopContentProps {
  initialCategory?: string;
  initialBrand?: string;
}

export function ShopContent({ initialCategory, initialBrand }: ShopContentProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>(
    initialBrand ? [initialBrand] : []
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 25000]);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filteredProducts = useMemo(() => {
    let products = [...ALL_PRODUCTS];

    // Filter by category
    if (selectedCategories.length > 0) {
      products = products.filter((p) => selectedCategories.includes(p.category));
    }

    // Filter by brand
    if (selectedBrands.length > 0) {
      products = products.filter((p) => selectedBrands.includes(p.brand));
    }

    // Filter by price (include null prices in results)
    products = products.filter((p) => {
      if (p.price === null) return true;
      return p.price >= priceRange[0] && p.price <= priceRange[1];
    });

    // Sort
    switch (sortBy) {
      case "price-low":
        products.sort((a, b) => {
          if (a.price === null) return 1;
          if (b.price === null) return -1;
          return a.price - b.price;
        });
        break;
      case "price-high":
        products.sort((a, b) => {
          if (a.price === null) return 1;
          if (b.price === null) return -1;
          return b.price - a.price;
        });
        break;
      default:
        // Featured - keep original order
        break;
    }

    return products;
  }, [selectedCategories, selectedBrands, priceRange, sortBy]);

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPriceRange([0, 25000]);
  };

  const filterProps = {
    selectedCategories,
    selectedBrands,
    priceRange,
    onCategoryChange: setSelectedCategories,
    onBrandChange: setSelectedBrands,
    onPriceChange: setPriceRange,
    onClearAll: clearAllFilters,
  };

  return (
    <div className="flex gap-8">
      {/* Desktop Sidebar */}
      <ShopFiltersSidebar {...filterProps} />

      <div className="flex-1">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            {/* Mobile Filter Button */}
            <ShopFiltersMobile {...filterProps} />
            <p className="text-gray-600">
              Showing <span className="font-semibold">{filteredProducts.length}</span> products
            </p>
          </div>

          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <p className="text-gray-600 mb-4">No products match your filters.</p>
            <button
              onClick={clearAllFilters}
              className="text-brand-green hover:underline font-medium"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
