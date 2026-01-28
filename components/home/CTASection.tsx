import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMPANY } from "@/lib/constants";

export function CTASection() {
  return (
    <section className="py-16 md:py-20 bg-brand-green">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Find Your Perfect Mower?
          </h2>

          {/* Subtext */}
          <p className="text-lg text-white/90 mb-8">
            Stop by our showroom or give us a call. Our experts are here to
            help.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="bg-white text-brand-green hover:bg-gray-100 font-semibold"
            >
              <Link href="/shop">Shop Equipment</Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 font-semibold bg-transparent"
            >
              <a
                href={`tel:${COMPANY.phoneRaw}`}
                className="inline-flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call {COMPANY.phone}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
