import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  Users,
  Wrench,
  Shield,
  MapPin,
  Clock,
  Phone,
  ArrowRight,
} from "lucide-react";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Lawn Equipment Company has been Boise's trusted mower dealer since 2006. Locally owned and operated, serving the Treasure Valley with top brands like Toro, Hustler, Walker & Echo.",
};

const VALUES = [
  {
    icon: Users,
    title: "Customer First",
    description:
      "We treat every customer like a neighbor. Whether you're a homeowner or commercial landscaper, you'll get personalized service and expert advice.",
  },
  {
    icon: Wrench,
    title: "Expert Service",
    description:
      "Our factory-trained technicians know these machines inside and out. We service what we sell and stand behind our work.",
  },
  {
    icon: Shield,
    title: "Quality Products",
    description:
      "We only carry brands we believe in. Every product in our showroom has earned its place through proven performance and reliability.",
  },
  {
    icon: Award,
    title: "Local Expertise",
    description:
      "We understand Idaho lawns. From Boise clay soil to mountain properties, we know what equipment works best for local conditions.",
  },
];

const BRAND_INFO = [
  {
    name: "Toro",
    description:
      "Industry leader in both residential and commercial mowers. Known for reliability and innovative features.",
  },
  {
    name: "Hustler",
    description:
      "Invented the zero-turn mower. Premium commercial equipment built for speed and durability.",
  },
  {
    name: "Walker",
    description:
      "The gold standard for out-front deck mowers. Exceptional cut quality and grass handling.",
  },
  {
    name: "Echo",
    description:
      "Professional-grade handheld equipment. Trimmers, blowers, and chainsaws built to last.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Lawn Equipment Company
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Since 2006, we&apos;ve been helping Treasure Valley residents and businesses keep
            their lawns looking great. We&apos;re not just a dealer—we&apos;re your neighbors who
            happen to know a lot about mowers.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Lawn Equipment Company was founded in 2006 with a simple mission: provide
                  the Boise area with quality lawn equipment and honest service. What started
                  as a small operation has grown into one of the Treasure Valley&apos;s most
                  trusted equipment dealers.
                </p>
                <p>
                  We&apos;re locally owned and operated—not a big box store or national chain.
                  When you walk through our doors, you&apos;ll be greeted by people who live in
                  this community and understand your needs.
                </p>
                <p>
                  Over the years, we&apos;ve built relationships with homeowners, landscaping
                  professionals, and property managers throughout Idaho. Many of our
                  customers have been with us since day one, and we&apos;re proud of the trust
                  they&apos;ve placed in us.
                </p>
              </div>
            </div>

            {/* Stats/Highlights */}
            <div className="bg-brand-green rounded-2xl p-8 text-white">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-1">
                    {new Date().getFullYear() - COMPANY.established}+
                  </div>
                  <div className="text-white/80">Years in Business</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-1">4</div>
                  <div className="text-white/80">Premium Brands</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-1">8</div>
                  <div className="text-white/80">Cities Served</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-1">1000s</div>
                  <div className="text-white/80">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values/Mission */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What We Stand For</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our values guide everything we do, from the products we choose to carry to how
              we treat every customer who walks through our door.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-xl p-6 border border-gray-200"
              >
                <div className="w-12 h-12 bg-brand-green-light rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-brand-green" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Expert Knowledge</h3>
              <p className="text-gray-600">
                Our team knows lawn equipment. We can help you choose the right machine for
                your property size, terrain, and budget—and teach you how to get the most
                out of it.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Full-Service Shop</h3>
              <p className="text-gray-600">
                We don&apos;t just sell equipment—we service it too. Our factory-trained
                technicians handle everything from routine maintenance to major repairs.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Competitive Pricing</h3>
              <p className="text-gray-600">
                Get dealer pricing with personal service. We offer financing options and
                stand behind every sale with expert support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brands We Carry */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Brands We Carry</h2>
          <p className="text-gray-600 mb-8">
            We&apos;re an authorized dealer for industry-leading brands. Each one has earned
            its place in our showroom.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {BRAND_INFO.map((brand) => (
              <Link
                key={brand.name}
                href={`/shop/brand/${brand.name.toLowerCase()}`}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:border-brand-green hover:shadow-md transition-all group"
              >
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-green mb-2">
                  {brand.name}
                </h3>
                <p className="text-gray-600 text-sm">{brand.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Location Info */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="grid md:grid-cols-2">
              {/* Map Embed */}
              <div className="h-64 md:h-auto bg-gray-200">
                <iframe
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2886.8!2d${COMPANY.coordinates.lng}!3d${COMPANY.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDM3JzEzLjEiTiAxMTbCsDE5JzExLjYiVw!5e0!3m2!1sen!2sus!4v1234567890`}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "256px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lawn Equipment Company Location"
                />
              </div>

              {/* Contact Info */}
              <div className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Visit Our Showroom</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-green mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">{COMPANY.address.full}</p>
                      <p className="text-gray-600 text-sm">Located on Fairview Ave</p>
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
                    <div>
                      <a
                        href={`tel:${COMPANY.phoneRaw}`}
                        className="text-brand-green font-semibold hover:underline"
                      >
                        {COMPANY.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 mt-6 text-brand-green font-semibold hover:underline"
                >
                  Get Directions & Contact Info
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-brand-green text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Perfect Mower?</h2>
          <p className="text-lg text-white/90 mb-8">
            Stop by our showroom to see our equipment in person and talk with our experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 bg-white text-brand-green px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Browse Equipment
            </Link>
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Call {COMPANY.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
