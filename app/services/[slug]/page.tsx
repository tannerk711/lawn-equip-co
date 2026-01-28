import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Scissors,
  Settings,
  Wrench,
  Shield,
  Clock,
  Check,
  Award,
  Phone,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ServiceRequestForm } from "@/components/services/ServiceRequestForm";
import { SERVICES, getServiceBySlug, getRelatedServices } from "@/lib/services";
import { COMPANY } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Scissors: Scissors,
  Settings: Settings,
  Wrench: Wrench,
  Shield: Shield,
};

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | Lawn Equipment Company",
    };
  }

  return {
    title: `${service.name} in Boise, ID | Lawn Equipment Company`,
    description: service.fullDescription,
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(slug);
  const Icon = iconMap[service.icon] || Wrench;

  return (
    <div className="min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-gray-100 py-3">
        <div className="container mx-auto px-4">
          <nav className="flex items-center text-sm text-gray-600">
            <Link href="/" className="hover:text-brand-green transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link
              href="/services"
              className="hover:text-brand-green transition-colors"
            >
              Services
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-gray-900 font-medium">{service.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-brand-green rounded-lg flex items-center justify-center">
                <Icon className="w-7 h-7 text-white" />
              </div>
              <Badge variant="secondary" className="text-sm">
                <Clock className="w-4 h-4 mr-1" />
                {service.turnaround}
              </Badge>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              {service.name} in Boise
            </h1>
            <p className="text-xl text-gray-600">{service.fullDescription}</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Pricing Section */}
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      Pricing
                    </h2>
                    {service.startingPrice ? (
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold text-brand-green">
                          ${service.startingPrice}
                        </span>
                        {service.priceNote && (
                          <span className="text-gray-600">
                            {service.priceNote}
                          </span>
                        )}
                      </div>
                    ) : (
                      <div>
                        <span className="text-2xl font-semibold text-brand-green">
                          {service.priceNote || "Contact for pricing"}
                        </span>
                        <p className="text-gray-600 mt-2">
                          Pricing varies based on equipment and service needed.
                          We&apos;ll provide a quote before any work begins.
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Features List */}
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      What&apos;s Included
                    </h2>
                    <ul className="space-y-3">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-6 h-6 bg-brand-green-light rounded-full flex items-center justify-center mt-0.5">
                            <Check className="w-4 h-4 text-brand-green" />
                          </div>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* FAQs */}
                <Card>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      Frequently Asked Questions
                    </h2>
                    <Accordion type="single" collapsible className="w-full">
                      {service.faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                          <AccordionTrigger className="text-left font-medium">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-gray-600">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column - Sidebar */}
              <div className="space-y-6">
                {/* Why Choose Us Box */}
                <Card className="bg-brand-green-light border-brand-green/20">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                      Why Choose Us
                    </h3>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <Award className="w-5 h-5 text-brand-green flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium text-gray-900">
                            Factory-Trained Technicians
                          </span>
                          <p className="text-sm text-gray-600">
                            Certified by major manufacturers
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <Clock className="w-5 h-5 text-brand-green flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium text-gray-900">
                            Fast Turnaround
                          </span>
                          <p className="text-sm text-gray-600">
                            Most repairs in 2-3 days
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <Shield className="w-5 h-5 text-brand-green flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium text-gray-900">
                            Guaranteed Work
                          </span>
                          <p className="text-sm text-gray-600">
                            We stand behind our service
                          </p>
                        </div>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Call CTA */}
                <Card className="bg-brand-green text-white">
                  <CardContent className="p-6 text-center">
                    <Phone className="w-10 h-10 mx-auto mb-3" />
                    <h3 className="text-xl font-bold mb-2">
                      Need Help Today?
                    </h3>
                    <p className="text-green-100 text-sm mb-4">
                      Call us for questions or to schedule service
                    </p>
                    <a
                      href={`tel:${COMPANY.phoneRaw}`}
                      className="inline-block w-full bg-white text-brand-green font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      {COMPANY.phone}
                    </a>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Request Form */}
      <section className="bg-gray-50 section-padding">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Request {service.name}
              </h2>
              <p className="text-gray-600">
                Fill out the form below and we&apos;ll get back to you within 2
                hours during business hours.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
              <ServiceRequestForm preselectedService={service.id} />
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Other Services
            </h2>
            <p className="text-gray-600">
              Explore our full range of lawn equipment services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {relatedServices.map((relatedService) => {
              const RelatedIcon = iconMap[relatedService.icon] || Wrench;
              return (
                <Link
                  key={relatedService.id}
                  href={`/services/${relatedService.slug}`}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 bg-brand-green-light rounded-lg flex items-center justify-center mb-4 group-hover:bg-brand-green transition-colors">
                        <RelatedIcon className="w-6 h-6 text-brand-green group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-brand-green transition-colors">
                        {relatedService.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">
                        {relatedService.shortDescription}
                      </p>
                      <span className="inline-flex items-center text-brand-green font-medium text-sm group-hover:translate-x-1 transition-transform">
                        Learn More <ArrowRight className="w-4 h-4 ml-1" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
