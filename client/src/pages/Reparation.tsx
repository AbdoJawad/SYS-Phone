import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RepairBooking from "@/components/RepairBooking";
import TrustSection from "@/components/TrustSection";
import Testimonials from "@/components/Testimonials";

export default function Reparation() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="border-b bg-muted/30">
          <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Service de Réparation
            </h1>
            <p className="text-lg text-muted-foreground">
              Réparation professionnelle avec diagnostic gratuit et garantie
            </p>
          </div>
        </div>
        <RepairBooking />
        <TrustSection />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
