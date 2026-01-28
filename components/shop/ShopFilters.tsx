"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, getUniqueBrands } from "@/lib/products";

interface ShopFiltersProps {
  selectedCategories: string[];
  selectedBrands: string[];
  priceRange: [number, number];
  onCategoryChange: (categories: string[]) => void;
  onBrandChange: (brands: string[]) => void;
  onPriceChange: (range: [number, number]) => void;
  onClearAll: () => void;
}

function FilterContent({
  selectedCategories,
  selectedBrands,
  priceRange,
  onCategoryChange,
  onBrandChange,
  onPriceChange,
  onClearAll,
}: ShopFiltersProps) {
  const brands = getUniqueBrands();

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    priceRange[0] > 0 ||
    priceRange[1] < 25000;

  const handleCategoryToggle = (slug: string) => {
    if (selectedCategories.includes(slug)) {
      onCategoryChange(selectedCategories.filter((c) => c !== slug));
    } else {
      onCategoryChange([...selectedCategories, slug]);
    }
  };

  const handleBrandToggle = (brand: string) => {
    if (selectedBrands.includes(brand)) {
      onBrandChange(selectedBrands.filter((b) => b !== brand));
    } else {
      onBrandChange([...selectedBrands, brand]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Clear Filters */}
      {hasActiveFilters && (
        <button
          onClick={onClearAll}
          className="text-sm text-brand-green hover:underline flex items-center gap-1"
        >
          <X className="w-4 h-4" />
          Clear all filters
        </button>
      )}

      {/* Categories */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">Category</h3>
        <div className="space-y-2">
          {CATEGORIES.map((category) => (
            <label key={category.slug} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedCategories.includes(category.slug)}
                onChange={() => handleCategoryToggle(category.slug)}
                className="w-4 h-4 rounded border-gray-300 text-brand-green focus:ring-brand-green"
              />
              <span className="text-gray-700">{category.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">Brand</h3>
        <div className="space-y-2">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => handleBrandToggle(brand)}
                className="w-4 h-4 rounded border-gray-300 text-brand-green focus:ring-brand-green"
              />
              <span className="text-gray-700">{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">Price Range</h3>
        <div className="space-y-3">
          <div className="flex gap-2 items-center">
            <div className="flex-1">
              <label className="text-xs text-gray-500">Min</label>
              <input
                type="number"
                value={priceRange[0]}
                onChange={(e) => onPriceChange([Number(e.target.value), priceRange[1]])}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                min={0}
                max={priceRange[1]}
              />
            </div>
            <span className="text-gray-400 mt-4">-</span>
            <div className="flex-1">
              <label className="text-xs text-gray-500">Max</label>
              <input
                type="number"
                value={priceRange[1]}
                onChange={(e) => onPriceChange([priceRange[0], Number(e.target.value)])}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                min={priceRange[0]}
                max={25000}
              />
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            {[
              { label: "Under $500", range: [0, 500] as [number, number] },
              { label: "$500-$5,000", range: [500, 5000] as [number, number] },
              { label: "$5,000-$10,000", range: [5000, 10000] as [number, number] },
              { label: "$10,000+", range: [10000, 25000] as [number, number] },
            ].map((preset) => (
              <button
                key={preset.label}
                onClick={() => onPriceChange(preset.range)}
                className={`text-xs px-2 py-1 rounded border ${
                  priceRange[0] === preset.range[0] && priceRange[1] === preset.range[1]
                    ? "border-brand-green bg-brand-green-light text-brand-green"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Desktop Sidebar Filter
export function ShopFiltersSidebar(props: ShopFiltersProps) {
  return (
    <aside className="hidden lg:block w-64 flex-shrink-0">
      <div className="sticky top-24 bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="font-bold text-lg text-gray-900 mb-4">Filters</h2>
        <FilterContent {...props} />
      </div>
    </aside>
  );
}

// Mobile Filter Button & Sheet
export function ShopFiltersMobile(props: ShopFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const hasActiveFilters =
    props.selectedCategories.length > 0 ||
    props.selectedBrands.length > 0 ||
    props.priceRange[0] > 0 ||
    props.priceRange[1] < 25000;

  return (
    <div className="lg:hidden">
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <Button variant="outline" className="gap-2">
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {hasActiveFilters && (
              <span className="bg-brand-green text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {props.selectedCategories.length + props.selectedBrands.length}
              </span>
            )}
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-80">
          <h2 className="font-bold text-lg text-gray-900 mb-4">Filters</h2>
          <FilterContent {...props} />
        </SheetContent>
      </Sheet>
    </div>
  );
}

// Combined export for backward compatibility
export function ShopFilters(props: ShopFiltersProps) {
  return (
    <>
      <ShopFiltersSidebar {...props} />
    </>
  );
}
