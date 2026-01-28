import { ShieldCheck, Award, Truck, Clock, Wrench } from "lucide-react";

const trustElements = [
  {
    icon: ShieldCheck,
    title: "Authorized Dealer",
    description: "Official Toro, Hustler, Walker & Echo dealer",
  },
  {
    icon: Award,
    title: "Top Rated",
    description: "100+ five-star reviews",
  },
  {
    icon: Truck,
    title: "Local Delivery",
    description: "Free delivery in Treasure Valley",
  },
  {
    icon: Clock,
    title: "Quick Turnaround",
    description: "Fast service & repairs",
  },
  {
    icon: Wrench,
    title: "Factory Trained",
    description: "Certified technicians",
  },
];

export function TrustBar() {
  return (
    <section className="bg-gray-50 py-6 border-y border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex overflow-x-auto md:overflow-visible md:grid md:grid-cols-5 gap-6 md:gap-4">
          {trustElements.map((item) => (
            <div
              key={item.title}
              className="flex-shrink-0 flex items-center gap-3 min-w-[200px] md:min-w-0"
            >
              <div className="flex-shrink-0 w-10 h-10 bg-brand-green-light rounded-full flex items-center justify-center">
                <item.icon className="w-5 h-5 text-brand-green" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">
                  {item.title}
                </p>
                <p className="text-gray-500 text-xs">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
