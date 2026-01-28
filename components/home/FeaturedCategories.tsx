import Link from "next/link";

const categories = [
  {
    title: "Zero Turn Mowers",
    linkText: "Shop Zero Turns",
    href: "/shop/zero-turn-mowers",
    image: "/images/categories/zero-turn.jpg",
  },
  {
    title: "Walk Behind Mowers",
    linkText: "Shop Walk Behinds",
    href: "/shop/walk-behind-mowers",
    image: "/images/categories/walk-behind.jpg",
  },
  {
    title: "Handheld Equipment",
    linkText: "Shop Handheld",
    href: "/shop/handheld-equipment",
    image: "/images/categories/handheld.jpg",
  },
  {
    title: "Schedule Service",
    linkText: "Book Service",
    href: "/services",
    image: "/images/categories/service.jpg",
  },
];

export function FeaturedCategories() {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="section-heading">Shop By Category</h2>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.title}
              href={category.href}
              className="group relative block overflow-hidden rounded-xl aspect-[4/3] shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* Background Image Placeholder */}
              <div
                className="absolute inset-0 bg-cover bg-center bg-brand-green transition-transform duration-300 group-hover:scale-105"
                style={{
                  backgroundImage: `url('${category.image}')`,
                }}
              />

              {/* Gradient Overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  {category.title}
                </h3>
                <span className="text-white/90 font-medium flex items-center gap-1 group-hover:text-accent-orange transition-colors">
                  {category.linkText}
                  <span className="transition-transform group-hover:translate-x-1">
                    &rarr;
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
