import { Shield, Wrench, Award, Truck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function TrustSection() {
  const stats = [
    {
      icon: Wrench,
      value: "15,000+",
      label: "Appareils réparés",
      description: "Depuis notre ouverture"
    },
    {
      icon: Shield,
      value: "98%",
      label: "Satisfaction client",
      description: "Basé sur 5000+ avis"
    },
    {
      icon: Award,
      value: "12 mois",
      label: "Garantie",
      description: "Sur tous nos produits"
    },
    {
      icon: Truck,
      value: "24-48h",
      label: "Livraison rapide",
      description: "Partout au NICE Fance"
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pourquoi choisir SYS-PHONE ?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Une expertise reconnue et un engagement qualité qui font la différence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center hover-elevate transition-all duration-200" data-testid={`card-stat-${index}`}>
              <CardContent className="p-6">
                <div className="inline-flex p-3 rounded-full bg-primary/10 mb-4">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-bold mb-2" data-testid={`text-stat-value-${index}`}>
                  {stat.value}
                </div>
                <div className="font-semibold mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
