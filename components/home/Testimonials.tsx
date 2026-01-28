import Link from "next/link";
import { Quote, Star, ArrowRight } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Daniel Ortiz",
    location: "Boise, ID",
    text: "I'm new in the lawn care industry. I wasn't really sure on what to start out with. Kevin made it super easy to narrow down what I was looking for, this company is my homebase for all my equipment purchases. Thank you!",
    rating: 5
  },
  {
    name: "Scott Barbee",
    location: "Boise, ID",
    text: "Great customer service. Cabe went above and beyond making sure my DR Trimmer Mower worked the way it should. Cabe is a huge asset to Lawn Equipment Company.",
    rating: 5
  },
  {
    name: "Claire Busacker",
    location: "Boise, ID",
    text: "I've been going to Lawn Equipment Company for years to have my lawnmower serviced. They had it fixed and running perfectly in three days. Professional, kind, and reasonably priced!",
    rating: 5
  }
];

function TestimonialCard({ testimonial }: { testimonial: typeof TESTIMONIALS[0] }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
      {/* Quote Icon */}
      <Quote className="w-10 h-10 text-brand-green/20 mb-4" />

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-brand-orange text-brand-orange" />
        ))}
      </div>

      {/* Quote Text */}
      <p className="text-gray-700 leading-relaxed mb-6">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      {/* Name and Location */}
      <div className="border-t pt-4">
        <p className="font-semibold text-gray-900">{testimonial.name}</p>
        <p className="text-sm text-gray-500">{testimonial.location}</p>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="section-heading">What Our Customers Say</h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </div>

        {/* Google Reviews Link */}
        <div className="text-center mt-10">
          <Link
            href="https://www.google.com/maps/place/Lawn+Equipment+Company"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-brand-green hover:text-brand-green-dark font-semibold text-lg transition-colors"
          >
            Read More Reviews on Google
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
