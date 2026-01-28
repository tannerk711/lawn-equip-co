import Link from "next/link";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/lib/constants";

export function LocationSection() {
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(COMPANY.address.full)}`;
  const embedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2885.9!2d${COMPANY.coordinates.lng}!3d${COMPANY.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDM3JzEzLjEiTiAxMTbCsDE5JzExLjYiVw!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus`;

  return (
    <section className="section-padding bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="section-heading">Visit Our Showroom</h2>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Left: Map */}
          <div className="relative h-[300px] lg:h-[400px] rounded-xl overflow-hidden shadow-lg">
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

          {/* Right: Contact Info */}
          <div className="flex flex-col justify-center space-y-6 p-6 bg-white rounded-xl shadow-sm">
            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-brand-green-light rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-brand-green" />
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
              <div className="flex-shrink-0 w-12 h-12 bg-brand-green-light rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6 text-brand-green" />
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

            {/* Hours */}
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-brand-green-light rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-brand-green" />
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

            {/* Get Directions Button */}
            <div className="pt-4">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <Navigation className="w-5 h-5" />
                  Get Directions
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
