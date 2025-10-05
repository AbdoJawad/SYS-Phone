import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoriesGrid from "@/components/CategoriesGrid";
import DetailedProductShowcase from "@/components/DetailedProductShowcase";
import SparePartsSection from "@/components/SparePartsSection";
import TrustSection from "@/components/TrustSection";
import RepairBooking from "@/components/RepairBooking";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <CategoriesGrid />
        <DetailedProductShowcase />
        <SparePartsSection />
        <TrustSection />
        <RepairBooking />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
