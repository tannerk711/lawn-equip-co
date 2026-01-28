import {
  Hero,
  TrustBar,
  FeaturedCategories,
  WhyChooseUs,
  FeaturedProducts,
  Testimonials,
  ServicesPreview,
  BrandsSection,
  HomeFAQ,
  LocationSection,
  CTASection,
} from "@/components/home";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <TrustBar />
      <FeaturedCategories />
      <WhyChooseUs />
      <FeaturedProducts />
      <Testimonials />
      <ServicesPreview />
      <BrandsSection />
      <HomeFAQ />
      <LocationSection />
      <CTASection />
    </div>
  );
}
