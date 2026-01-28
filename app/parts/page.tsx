import type { Metadata } from "next";
import { COMPANY } from "@/lib/constants";
import { PartsRequestForm } from "@/components/parts/PartsRequestForm";
import { Phone, Clock, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Parts Request",
  description:
    "Request parts for your lawn equipment. We stock parts for Toro, Hustler, Walker, Echo and more. Fast ordering with expert assistance.",
};

export default function PartsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Parts Request
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Need a part for your lawn equipment? Fill out the form below and we&apos;ll get
            back to you with availability and pricing.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form Column */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Submit a Parts Request
                </h2>
                <p className="text-gray-600 mb-6">
                  Provide as much information as possible to help us find the exact part
                  you need.
                </p>
                <PartsRequestForm />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Response Time */}
              <div className="bg-brand-green-light rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="w-6 h-6 text-brand-green" />
                  <h3 className="font-semibold text-gray-900">Quick Response</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  We&apos;ll respond with availability and pricing within{" "}
                  <strong>1 business day</strong>.
                </p>
              </div>

              {/* What We Stock */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Parts We Stock</h3>
                <ul className="space-y-2">
                  {[
                    "Blades & blade bolts",
                    "Filters (air, oil, fuel)",
                    "Belts & pulleys",
                    "Spark plugs",
                    "Batteries",
                    "Trimmer line & heads",
                    "Chains & bars",
                    "Engine components",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-brand-green flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Brands */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Brands Supported</h3>
                <div className="flex flex-wrap gap-2">
                  {["Toro", "Hustler", "Walker", "Echo", "Briggs & Stratton", "Kohler", "Kawasaki"].map(
                    (brand) => (
                      <span
                        key={brand}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                      >
                        {brand}
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* Call Us */}
              <div className="bg-gray-900 text-white rounded-xl p-6">
                <h3 className="font-semibold mb-2">Need It Faster?</h3>
                <p className="text-gray-300 text-sm mb-4">
                  Call us directly for immediate assistance with your parts order.
                </p>
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="flex items-center gap-2 text-white font-semibold hover:text-brand-green-light transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  {COMPANY.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            How to Find Your Part Numbers
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="text-2xl font-bold text-brand-green mb-2">1</div>
              <h3 className="font-semibold text-gray-900 mb-2">Check Your Manual</h3>
              <p className="text-gray-600 text-sm">
                Your owner&apos;s manual usually contains a parts diagram and part numbers
                for common replacement items.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="text-2xl font-bold text-brand-green mb-2">2</div>
              <h3 className="font-semibold text-gray-900 mb-2">Find Model & Serial</h3>
              <p className="text-gray-600 text-sm">
                Look for a metal plate or sticker on your equipment with the model and
                serial numbers. This helps us identify exact parts.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="text-2xl font-bold text-brand-green mb-2">3</div>
              <h3 className="font-semibold text-gray-900 mb-2">Describe the Part</h3>
              <p className="text-gray-600 text-sm">
                If you can&apos;t find part numbers, describe what the part does and where
                it&apos;s located. We can often identify it from there.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
