import { Metadata } from "next";
import Link from "next/link";
import {
  Scissors,
  Settings,
  Wrench,
  Shield,
  Clock,
  Award,
  Users,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ServiceRequestForm } from "@/components/services/ServiceRequestForm";
import { SERVICES } from "@/lib/services";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Expert Service & Repair | Lawn Equipment Company | Boise, ID",
  description:
    "Professional lawn equipment service and repair in Boise, ID. Blade sharpening, seasonal tune-ups, small engine repair, and warranty service. Fast turnaround, expert technicians.",
};

const iconMap: Record<string, React.ElementType> = {
  Scissors: Scissors,
  Settings: Settings,
  Wrench: Wrench,
  Shield: Shield,
};

const benefits = [
  {
    icon: Clock,
    title: "Fast Turnaround",
    description:
      "Most services completed within 2-3 business days. Same-day blade sharpening available.",
  },
  {
    icon: Award,
    title: "Factory-Trained Technicians",
    description:
      "Our team is certified by Toro, Hustler, Walker, and Echo for expert service.",
  },
  {
    icon: Users,
    title: "Family-Owned Since 2006",
    description:
      "We treat every customer like family and stand behind our work 100%.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Expert Service & Repair
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Keep your lawn equipment running like new with professional service
            from Boise&apos;s trusted experts. From blade sharpening to complete
            engine rebuilds, we do it all.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {SERVICES.map((service) => {
              const Icon = iconMap[service.icon] || Wrench;
              return (
                <Link key={service.id} href={`/services/${service.slug}`}>
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-brand-green-light rounded-lg flex items-center justify-center group-hover:bg-brand-green transition-colors">
                          <Icon className="w-6 h-6 text-brand-green group-hover:text-white transition-colors" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-brand-green transition-colors">
                            {service.name}
                          </h3>
                          <p className="text-gray-600 mb-3">
                            {service.shortDescription}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="text-sm">
                              {service.startingPrice ? (
                                <span className="font-semibold text-brand-green">
                                  Starting at ${service.startingPrice}
                                  {service.priceNote && (
                                    <span className="text-gray-500 font-normal">
                                      {" "}
                                      {service.priceNote}
                                    </span>
                                  )}
                                </span>
                              ) : (
                                <span className="font-semibold text-brand-green">
                                  {service.priceNote || "Contact for pricing"}
                                </span>
                              )}
                            </div>
                            <span className="inline-flex items-center text-brand-green font-medium text-sm group-hover:translate-x-1 transition-transform">
                              Learn More <ArrowRight className="w-4 h-4 ml-1" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose Us for Service
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              When your equipment needs service, you want it done right the
              first time. Here&apos;s why Boise trusts us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-green-light rounded-full mb-4">
                    <Icon className="w-8 h-8 text-brand-green" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Request Form */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Request Service
              </h2>
              <p className="text-gray-600">
                Fill out the form below and we&apos;ll get back to you within 2
                hours during business hours.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
              <ServiceRequestForm />
            </div>
          </div>
        </div>
      </section>

      {/* Call CTA */}
      <section className="bg-brand-green py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Need Service Today?
          </h2>
          <p className="text-green-100 mb-6 max-w-xl mx-auto">
            For urgent repairs or same-day blade sharpening, give us a call.
          </p>
          <a
            href={`tel:${COMPANY.phoneRaw}`}
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-brand-green font-bold text-xl rounded-lg hover:bg-gray-100 transition-colors"
          >
            {COMPANY.phone}
          </a>
        </div>
      </section>
    </div>
  );
}
