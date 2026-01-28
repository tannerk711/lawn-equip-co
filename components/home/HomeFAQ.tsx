import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    question: "Do you service lawn mowers, or do you only sell them?",
    answer:
      "We both service and sell lawn mowers. Whether you need maintenance, repairs, or a brand-new unit, we've got you covered.",
  },
  {
    question: "Do you offer blade sharpening services?",
    answer:
      "Yes, we do. Blade sharpening is one of the many services we provide to help keep your equipment in top condition.",
  },
  {
    question: "Do you repair generators or pressure washers?",
    answer:
      "We service the engine components of both generators and pressure washers. However, we do not work on the electrical generating systems or pump systems.",
  },
  {
    question: "Do you work on Honda mowers?",
    answer:
      "Absolutely. We service Honda mowers and are well-equipped to handle maintenance and repair needs.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve the entire Treasure Valley including Boise, Meridian, Nampa, Caldwell, Eagle, Kuna, Star, and surrounding areas.",
  },
];

export function HomeFAQ() {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="section-heading">Frequently Asked Questions</h2>
        </div>

        {/* Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base font-semibold text-gray-900 hover:text-brand-green hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* View All Link */}
          <div className="mt-8 text-center">
            <Link
              href="/contact#faq"
              className="inline-flex items-center gap-2 text-brand-green font-semibold hover:text-brand-green-dark transition-colors"
            >
              View All FAQs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
