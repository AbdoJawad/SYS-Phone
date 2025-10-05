import { Cpu, Battery, Monitor, Camera, Smartphone, Laptop, HardDrive, MemoryStick } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface SparePart {
  id: string;
  name: string;
  category: string;
  icon: any;
  price: number;
  compatibility: string[];
  inStock: boolean;
  popular?: boolean;
}

export default function SparePartsSection() {
  const spareParts: SparePart[] = [
    {
      id: "1",
      name: "Écran LCD iPhone 13/14",
      category: "Smartphone",
      icon: Monitor,
      price: 89,
      compatibility: ["iPhone 13", "iPhone 14"],
      inStock: true,
      popular: true,
    },
    {
      id: "2",
      name: "Batterie Samsung Galaxy S21/S22",
      category: "Smartphone",
      icon: Battery,
      price: 35,
      compatibility: ["Galaxy S21", "Galaxy S22"],
      inStock: true,
      popular: true,
    },
    {
      id: "3",
      name: "RAM DDR4 16GB",
      category: "Ordinateur",
      icon: MemoryStick,
      price: 65,
      compatibility: ["Dell", "HP", "Lenovo"],
      inStock: true,
    },
    {
      id: "4",
      name: "SSD 1TB NVMe",
      category: "Ordinateur",
      icon: HardDrive,
      price: 95,
      compatibility: ["MacBook", "PC Portable"],
      inStock: true,
      popular: true,
    },
    {
      id: "5",
      name: "Caméra arrière iPhone 14 Pro",
      category: "Smartphone",
      icon: Camera,
      price: 120,
      compatibility: ["iPhone 14 Pro", "iPhone 14 Pro Max"],
      inStock: true,
    },
    {
      id: "6",
      name: "Processeur Intel i7 12th Gen",
      category: "Ordinateur",
      icon: Cpu,
      price: 299,
      compatibility: ["Desktop PC"],
      inStock: false,
    },
    {
      id: "7",
      name: "Écran MacBook Pro 13\"",
      category: "Ordinateur",
      icon: Monitor,
      price: 450,
      compatibility: ["MacBook Pro 13\" M1/M2"],
      inStock: true,
    },
    {
      id: "8",
      name: "Batterie MacBook Air M1",
      category: "Ordinateur",
      icon: Battery,
      price: 89,
      compatibility: ["MacBook Air M1"],
      inStock: true,
    },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pièces détachées
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Pièces d'origine pour smartphones et ordinateurs. Qualité garantie.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {spareParts.map((part) => (
            <Card
              key={part.id}
              className="group overflow-hidden hover-elevate transition-all duration-200"
              data-testid={`card-spare-part-${part.id}`}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <part.icon className="h-6 w-6 text-primary" />
                  </div>
                  {part.popular && (
                    <Badge variant="secondary" className="text-xs">
                      Populaire
                    </Badge>
                  )}
                </div>

                <div className="mb-3">
                  <Badge variant="outline" className="text-xs mb-2">
                    {part.category}
                  </Badge>
                  <h3 className="font-semibold text-sm mb-2" data-testid={`text-part-name-${part.id}`}>
                    {part.name}
                  </h3>
                  <div className="text-xs text-muted-foreground mb-2">
                    Compatible: {part.compatibility.join(", ")}
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-bold" data-testid={`text-part-price-${part.id}`}>
                    {part.price}€
                  </span>
                  {part.inStock ? (
                    <Badge className="bg-chart-2 text-white text-xs">
                      En stock
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="text-xs">
                      Rupture
                    </Badge>
                  )}
                </div>

                <Button
                  className="w-full text-sm"
                  size="sm"
                  disabled={!part.inStock}
                  onClick={() => console.log('Add spare part to cart:', part.id)}
                  data-testid={`button-add-part-${part.id}`}
                >
                  {part.inStock ? "Ajouter au panier" : "Indisponible"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <a href="/pieces-detachees">
            <Button variant="outline" size="lg" className="hover-elevate active-elevate-2" data-testid="button-view-all-parts">
              Voir toutes les pièces
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
