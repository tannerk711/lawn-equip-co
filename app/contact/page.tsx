import { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { ContactForm } from "@/components/shared/ContactForm";
import { COMPANY, SERVICE_AREAS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us | Lawn Equipment Company | Boise, ID",
  description:
    "Contact Lawn Equipment Company in Boise for lawn mower sales, service, and parts. Call (208) 898-0539 or visit our showroom.",
};

export default function ContactPage() {
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(COMPANY.address.full)}`;
  const embedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2885.9!2d${COMPANY.coordinates.lng}!3d${COMPANY.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDM3JzEzLjEiTiAxMTbCsDE5JzExLjYiVw!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus`;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Left Column - Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Send Us a Message
              </h2>
              <ContactForm />
            </div>

            {/* Right Column - Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Contact Information
              </h2>

              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-brand-green-light rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-brand-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                    <Link
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-brand-green transition-colors"
                    >
                      {COMPANY.address.street}
                      <br />
                      {COMPANY.address.city}, {COMPANY.address.state}{" "}
                      {COMPANY.address.zip}
                    </Link>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-brand-green-light rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-brand-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                    <a
                      href={`tel:${COMPANY.phoneRaw}`}
                      className="text-gray-600 hover:text-brand-green transition-colors text-lg font-medium"
                    >
                      {COMPANY.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-brand-green-light rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-brand-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <a
                      href="mailto:info@lawnequipmentco.com"
                      className="text-gray-600 hover:text-brand-green transition-colors"
                    >
                      info@lawnequipmentco.com
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-brand-green-light rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-brand-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Hours</h3>
                    <div className="text-gray-600 space-y-1">
                      <p>{COMPANY.hours.weekdays}</p>
                      <p>{COMPANY.hours.saturday}</p>
                      <p>{COMPANY.hours.sunday}</p>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="pt-4">
                  <div className="relative h-[200px] rounded-lg overflow-hidden">
                    <iframe
                      src={embedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Lawn Equipment Company Location"
                      className="absolute inset-0"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prefer to Call Section */}
      <section className="bg-brand-green-light py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Prefer to Call?
          </h2>
          <a
            href={`tel:${COMPANY.phoneRaw}`}
            className="text-4xl md:text-5xl font-bold text-brand-green hover:text-brand-green-dark transition-colors"
          >
            {COMPANY.phone}
          </a>
          <p className="text-gray-600 mt-4">
            Our team is available to help Monday - Friday 8AM-5PM, Saturday
            9AM-1PM
          </p>
        </div>
      </section>

      {/* Service Areas Section */}
      <section className="section-padding" id="faq">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Service Areas
            </h2>
            <p className="text-gray-600 mb-8">
              We proudly serve the entire Treasure Valley. Whether you&apos;re in
              Boise or a surrounding community, we&apos;re here to help with all your
              lawn equipment needs.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {SERVICE_AREAS.map((area) => (
                <span
                  key={area.slug}
                  className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-brand-green-light hover:text-brand-green transition-colors"
                >
                  {area.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
