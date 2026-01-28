import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Clock, Phone, ArrowRight } from "lucide-react";
import { COMPANY, SERVICE_AREAS, BRANDS } from "@/lib/constants";

interface LocationPageProps {
  params: Promise<{ city: string }>;
}

const CITY_CONTENT: Record<
  string,
  { intro: string; localInfo: string }
> = {
  boise: {
    intro:
      "As Boise's hometown lawn equipment dealer, we're conveniently located on Fairview Ave. Whether you're maintaining your Boise Bench bungalow or a North End estate, we have the equipment you need.",
    localInfo:
      "Our showroom is centrally located in Boise, making it easy to stop by before or after work. We're just off I-84 with plenty of parking.",
  },
  meridian: {
    intro:
      "Serving Meridian homeowners and landscaping professionals with quality lawn equipment. Just a quick drive down Fairview Ave from anywhere in Meridian.",
    localInfo:
      "Meridian residents love our convenient location—just 15 minutes from the Village at Meridian. Pick up parts on your lunch break or browse equipment on the weekend.",
  },
  nampa: {
    intro:
      "Nampa's go-to source for professional lawn equipment. We serve residential customers and commercial landscapers throughout Canyon County.",
    localInfo:
      "The drive from downtown Nampa to our Boise showroom takes about 25 minutes via I-84. Many of our Nampa customers combine a trip to us with other Boise errands.",
  },
  caldwell: {
    intro:
      "Caldwell residents trust us for their lawn equipment needs. From compact residential mowers to commercial fleet equipment, we've got you covered.",
    localInfo:
      "Located about 30 minutes from Caldwell, we're worth the drive for expert service and competitive pricing you won't find at big box stores.",
  },
  eagle: {
    intro:
      "Eagle's larger lots and custom properties deserve premium lawn equipment. We help Eagle homeowners choose the right mowers for their unique landscapes.",
    localInfo:
      "Just 20 minutes from downtown Eagle, our location is an easy stop on your way to or from Boise. Many Eagle customers appreciate our zero-turn selection for their larger properties.",
  },
  kuna: {
    intro:
      "Kuna's growing community needs reliable lawn equipment. We serve Kuna homeowners with the same expertise and personal service we've provided since 2006.",
    localInfo:
      "From Kuna, you can reach us in about 20 minutes. We see many Kuna customers who are outgrowing their entry-level equipment and ready to upgrade.",
  },
  star: {
    intro:
      "Star residents know that quality equipment makes lawn care easier. We help Star homeowners choose machines that handle Idaho's unique growing conditions.",
    localInfo:
      "Star is about 25 minutes from our showroom. Many Star customers visit us when they're ready to invest in equipment that will last for years.",
  },
  "garden-city": {
    intro:
      "Garden City's mix of residential and commercial properties requires versatile equipment. We offer solutions for every type of property in Garden City.",
    localInfo:
      "Just 10 minutes from Garden City, we're practically in your backyard. Stop by on your way home from the Boise River Greenbelt!",
  },
};

export async function generateStaticParams() {
  return SERVICE_AREAS.map((area) => ({
    city: area.slug,
  }));
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { city: citySlug } = await params;
  const area = SERVICE_AREAS.find((a) => a.slug === citySlug);

  if (!area) {
    return { title: "Location Not Found" };
  }

  return {
    title: `Lawn Equipment Near ${area.name}, ID | Mower Sales & Service`,
    description: `${area.name}'s trusted lawn equipment dealer. Toro, Hustler, Walker & Echo. ${area.distance} from ${area.name}. Visit our Boise showroom!`,
  };
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { city: citySlug } = await params;
  const area = SERVICE_AREAS.find((a) => a.slug === citySlug);

  if (!area) {
    notFound();
  }

  const cityContent = CITY_CONTENT[citySlug] || {
    intro: `Serving ${area.name} with quality lawn equipment since 2006.`,
    localInfo: `Located ${area.distance} from ${area.name}.`,
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-brand-green font-medium mb-2">
            {area.distance} from {area.name}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Lawn Equipment Dealer Serving {area.name}, Idaho
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl">{cityContent.intro}</p>
        </div>
      </section>

      {/* Map & Contact */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Map */}
            <div className="bg-gray-200 rounded-xl overflow-hidden h-80 lg:h-auto">
              <iframe
                src={`https://www.google.com/maps/embed/v1/directions?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&origin=${encodeURIComponent(
                  area.name + ", ID"
                )}&destination=${encodeURIComponent(COMPANY.address.full)}&mode=driving`}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "320px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Directions from ${area.name} to Lawn Equipment Company`}
              />
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Visit Us</h2>
                <p className="text-gray-600 mb-4">{cityContent.localInfo}</p>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-green mt-1" />
                  <div>
                    <p className="font-medium text-gray-900">{COMPANY.address.full}</p>
                    <p className="text-gray-600 text-sm">{area.distance} from {area.name}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-brand-green mt-1" />
                  <div>
                    <p className="text-gray-900">{COMPANY.hours.weekdays}</p>
                    <p className="text-gray-900">{COMPANY.hours.saturday}</p>
                    <p className="text-gray-600">{COMPANY.hours.sunday}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-brand-green mt-1" />
                  <a
                    href={`tel:${COMPANY.phoneRaw}`}
                    className="text-brand-green font-semibold hover:underline"
                  >
                    {COMPANY.phone}
                  </a>
                </div>
              </div>

              <a
                href={`https://www.google.com/maps/dir/${encodeURIComponent(
                  area.name + ", ID"
                )}/${encodeURIComponent(COMPANY.address.full)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-green text-white px-6 py-3 rounded-lg font-semibold hover:bg-brand-green-dark transition-colors"
              >
                Get Directions from {area.name}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Services for {area.name} Customers
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Equipment Sales",
                description:
                  "Browse our showroom for zero-turn mowers, walk behinds, and handheld equipment from top brands.",
              },
              {
                title: "Expert Repairs",
                description:
                  "Factory-trained technicians service all major brands. Bring in your equipment for fast, reliable repairs.",
              },
              {
                title: "Parts Department",
                description:
                  "We stock common parts and can order anything you need. Same-day pickup available for in-stock items.",
              },
              {
                title: "Seasonal Tune-Ups",
                description:
                  "Keep your equipment running smoothly with annual maintenance. Schedule before the busy season!",
              },
            ].map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-xl p-6 border border-gray-200"
              >
                <h3 className="font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Brands Available to {area.name}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {BRANDS.map((brand) => (
              <Link
                key={brand.slug}
                href={`/shop/brand/${brand.slug}`}
                className="bg-white rounded-xl p-6 border border-gray-200 text-center hover:border-brand-green hover:shadow-md transition-all"
              >
                <span className="font-semibold text-gray-900">{brand.name}</span>
              </Link>
            ))}
          </div>
          <p className="text-gray-600 text-center mt-6">
            Authorized dealer for all brands. Full manufacturer warranty support.
          </p>
        </div>
      </section>

      {/* Other Locations */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Also Serving These Areas
          </h2>
          <div className="flex flex-wrap gap-3">
            {SERVICE_AREAS.filter((a) => a.slug !== citySlug).map((a) => (
              <Link
                key={a.slug}
                href={`/locations/${a.slug}`}
                className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 hover:border-brand-green hover:text-brand-green transition-all"
              >
                {a.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-green text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Visit from {area.name}?
          </h2>
          <p className="text-lg text-white/90 mb-6">
            Stop by our showroom or give us a call. We&apos;re just {area.distance} away!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 bg-white text-brand-green px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Call {COMPANY.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
