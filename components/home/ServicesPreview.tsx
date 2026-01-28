import Link from "next/link";
import { Scissors, Settings, Wrench, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const SERVICES = [
  {
    icon: Scissors,
    title: "Blade Sharpening",
    price: "Starting at $15",
    slug: "blade-sharpening"
  },
  {
    icon: Settings,
    title: "Seasonal Tune-Ups",
    price: "Starting at $89",
    slug: "seasonal-tune-ups"
  },
  {
    icon: Wrench,
    title: "Small Engine Repair",
    price: "Free Diagnosis",
    slug: "small-engine-repair"
  },
  {
    icon: Shield,
    title: "Warranty Service",
    price: "Hassle-Free",
    slug: "warranty-service"
  }
];

export function ServicesPreview() {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="section-heading">Expert Service & Repair</h2>
          <p className="text-gray-600 text-lg mt-2">
            Keep your equipment running like new
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group"
            >
              <div className="bg-gray-50 rounded-xl p-6 text-center hover:bg-brand-green hover:text-white transition-colors h-full">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-green-light group-hover:bg-white/20 rounded-full mb-4 transition-colors">
                  <service.icon className="w-8 h-8 text-brand-green group-hover:text-white transition-colors" />
                </div>

                {/* Title */}
                <h3 className="font-bold text-lg mb-2 text-gray-900 group-hover:text-white transition-colors">
                  {service.title}
                </h3>

                {/* Price */}
                <p className="text-brand-orange group-hover:text-white/90 font-semibold transition-colors">
                  {service.price}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-10">
          <Link href="/services">
            <Button
              variant="outline"
              className="border-brand-green text-brand-green hover:bg-brand-green hover:text-white"
            >
              View All Services
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
