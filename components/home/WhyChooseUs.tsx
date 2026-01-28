import { UserCheck, Wrench, MapPin } from "lucide-react";

const reasons = [
  {
    icon: UserCheck,
    title: "Expert Guidance",
    description:
      "Our team helps you find the perfect equipment for your property size and needs.",
  },
  {
    icon: Wrench,
    title: "Certified Service",
    description:
      "Factory-trained technicians for Toro, Hustler, Walker, and Echo equipment.",
  },
  {
    icon: MapPin,
    title: "Local & Reliable",
    description:
      "Locally owned since 2006. We're your neighbors, and we stand behind every sale.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="section-heading">
            Why Treasure Valley Trusts Lawn Equipment Company
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-green-light rounded-full mb-6">
                <reason.icon className="w-8 h-8 text-brand-green" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {reason.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
