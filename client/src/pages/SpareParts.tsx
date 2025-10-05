import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { SlidersHorizontal, Cpu, Battery, Monitor, Camera, HardDrive, MemoryStick, Mic, Speaker } from "lucide-react";

interface SparePart {
  id: string;
  name: string;
  category: string;
  type: string;
  icon: any;
  price: number;
  originalPrice?: number;
  compatibility: string[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
  popular?: boolean;
}

export default function SpareParts() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const spareParts: SparePart[] = [
    {
      id: "1",
      name: "Écran LCD iPhone 13/14",
      category: "Smartphone",
      type: "Écran",
      icon: Monitor,
      price: 89,
      originalPrice: 119,
      compatibility: ["iPhone 13", "iPhone 14"],
      inStock: true,
      rating: 4.8,
      reviewCount: 145,
      popular: true,
    },
    {
      id: "2",
      name: "Batterie Samsung Galaxy S21/S22",
      category: "Smartphone",
      type: "Batterie",
      icon: Battery,
      price: 35,
      originalPrice: 49,
      compatibility: ["Galaxy S21", "Galaxy S22"],
      inStock: true,
      rating: 4.7,
      reviewCount: 89,
      popular: true,
    },
    {
      id: "3",
      name: "RAM DDR4 16GB 3200MHz",
      category: "Ordinateur",
      type: "Mémoire",
      icon: MemoryStick,
      price: 65,
      originalPrice: 85,
      compatibility: ["Dell", "HP", "Lenovo"],
      inStock: true,
      rating: 4.9,
      reviewCount: 234,
    },
    {
      id: "4",
      name: "SSD 1TB NVMe M.2",
      category: "Ordinateur",
      type: "Stockage",
      icon: HardDrive,
      price: 95,
      originalPrice: 129,
      compatibility: ["MacBook", "PC Portable"],
      inStock: true,
      rating: 4.8,
      reviewCount: 312,
      popular: true,
    },
    {
      id: "5",
      name: "Caméra arrière iPhone 14 Pro",
      category: "Smartphone",
      type: "Caméra",
      icon: Camera,
      price: 120,
      originalPrice: 159,
      compatibility: ["iPhone 14 Pro", "iPhone 14 Pro Max"],
      inStock: true,
      rating: 4.6,
      reviewCount: 67,
    },
    {
      id: "6",
      name: "Processeur Intel i7 12th Gen",
      category: "Ordinateur",
      type: "Processeur",
      icon: Cpu,
      price: 299,
      originalPrice: 399,
      compatibility: ["Desktop PC"],
      inStock: false,
      rating: 4.9,
      reviewCount: 156,
    },
    {
      id: "7",
      name: "Écran MacBook Pro 13\" Retina",
      category: "Ordinateur",
      type: "Écran",
      icon: Monitor,
      price: 450,
      originalPrice: 599,
      compatibility: ["MacBook Pro 13\" M1/M2"],
      inStock: true,
      rating: 4.7,
      reviewCount: 98,
    },
    {
      id: "8",
      name: "Batterie MacBook Air M1",
      category: "Ordinateur",
      type: "Batterie",
      icon: Battery,
      price: 89,
      originalPrice: 119,
      compatibility: ["MacBook Air M1"],
      inStock: true,
      rating: 4.8,
      reviewCount: 123,
    },
    {
      id: "9",
      name: "Écran Samsung Galaxy S23",
      category: "Smartphone",
      type: "Écran",
      icon: Monitor,
      price: 75,
      originalPrice: 99,
      compatibility: ["Galaxy S23"],
      inStock: true,
      rating: 4.6,
      reviewCount: 78,
    },
    {
      id: "10",
      name: "Microphone iPhone 12/13",
      category: "Smartphone",
      type: "Audio",
      icon: Mic,
      price: 25,
      compatibility: ["iPhone 12", "iPhone 13"],
      inStock: true,
      rating: 4.5,
      reviewCount: 45,
    },
    {
      id: "11",
      name: "Haut-parleur iPad Pro",
      category: "Smartphone",
      type: "Audio",
      icon: Speaker,
      price: 35,
      compatibility: ["iPad Pro 11\"", "iPad Pro 12.9\""],
      inStock: true,
      rating: 4.7,
      reviewCount: 56,
    },
    {
      id: "12",
      name: "SSD 512GB SATA",
      category: "Ordinateur",
      type: "Stockage",
      icon: HardDrive,
      price: 55,
      originalPrice: 75,
      compatibility: ["PC Desktop", "PC Portable"],
      inStock: true,
      rating: 4.6,
      reviewCount: 189,
    },
  ];

  const categories = [
    { id: "smartphone", label: "Smartphone", count: 6 },
    { id: "ordinateur", label: "Ordinateur", count: 6 },
  ];

  const types = [
    { id: "ecran", label: "Écran", count: 4 },
    { id: "batterie", label: "Batterie", count: 3 },
    { id: "stockage", label: "Stockage", count: 2 },
    { id: "memoire", label: "Mémoire", count: 1 },
    { id: "processeur", label: "Processeur", count: 1 },
    { id: "camera", label: "Caméra", count: 1 },
    { id: "audio", label: "Audio", count: 2 },
  ];

  const handleCategoryToggle = (categoryId: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId) ? prev.filter(id => id !== categoryId) : [...prev, categoryId]
    );
  };

  const handleTypeToggle = (typeId: string) => {
    setSelectedTypes(prev =>
      prev.includes(typeId) ? prev.filter(id => id !== typeId) : [...prev, typeId]
    );
  };

  const discount = (part: SparePart) => 
    part.originalPrice ? Math.round(((part.originalPrice - part.price) / part.originalPrice) * 100) : 0;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="border-b bg-muted/30">
          <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Pièces détachées
            </h1>
            <p className="text-muted-foreground">
              {spareParts.length} pièces disponibles pour smartphones et ordinateurs
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-24 space-y-6">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-5 w-5" />
                  <h2 className="text-lg font-semibold">Filtres</h2>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="font-semibold text-sm">Catégorie</h3>
                  <div className="space-y-3">
                    {categories.map((category) => (
                      <div key={category.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={`category-${category.id}`}
                          checked={selectedCategories.includes(category.id)}
                          onCheckedChange={() => handleCategoryToggle(category.id)}
                          data-testid={`checkbox-category-${category.id}`}
                        />
                        <Label
                          htmlFor={`category-${category.id}`}
                          className="text-sm font-normal cursor-pointer flex items-center justify-between flex-1"
                        >
                          <span>{category.label}</span>
                          <span className="text-xs text-muted-foreground">({category.count})</span>
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <h3 className="font-semibold text-sm">Type de pièce</h3>
                  <div className="space-y-3">
                    {types.map((type) => (
                      <div key={type.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={`type-${type.id}`}
                          checked={selectedTypes.includes(type.id)}
                          onCheckedChange={() => handleTypeToggle(type.id)}
                          data-testid={`checkbox-type-${type.id}`}
                        />
                        <Label
                          htmlFor={`type-${type.id}`}
                          className="text-sm font-normal cursor-pointer flex items-center justify-between flex-1"
                        >
                          <span>{type.label}</span>
                          <span className="text-xs text-muted-foreground">({type.count})</span>
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            <div className="flex-1">
              <div className="flex items-center justify-between mb-6 gap-4">
                <Button
                  variant="outline"
                  className="lg:hidden hover-elevate active-elevate-2"
                  onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                  data-testid="button-mobile-filters"
                >
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filtres
                </Button>

                <div className="flex items-center gap-4 ml-auto">
                  <span className="text-sm text-muted-foreground hidden md:inline">
                    Trier par:
                  </span>
                  <Select defaultValue="popular">
                    <SelectTrigger className="w-[180px]" data-testid="select-sort">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="popular">Popularité</SelectItem>
                      <SelectItem value="price-asc">Prix croissant</SelectItem>
                      <SelectItem value="price-desc">Prix décroissant</SelectItem>
                      <SelectItem value="rating">Meilleures notes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                        <div className="flex flex-col gap-1 items-end">
                          {part.popular && (
                            <Badge variant="secondary" className="text-xs">
                              Populaire
                            </Badge>
                          )}
                          {discount(part) > 0 && (
                            <Badge variant="destructive" className="text-xs font-bold">
                              -{discount(part)}%
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="mb-3">
                        <Badge variant="outline" className="text-xs mb-2">
                          {part.category}
                        </Badge>
                        <h3 className="font-semibold text-sm mb-2 min-h-[2.5rem]" data-testid={`text-part-name-${part.id}`}>
                          {part.name}
                        </h3>
                        <div className="text-xs text-muted-foreground mb-3">
                          Compatible: {part.compatibility.join(", ")}
                        </div>

                        <div className="flex items-center gap-1 mb-3">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`h-3 w-3 ${
                                  i < Math.floor(part.rating) ? "text-chart-4 fill-chart-4" : "text-muted stroke-muted"
                                }`}
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                strokeWidth="2"
                                stroke="currentColor"
                                fill="none"
                              >
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                              </svg>
                            ))}
                          </div>
                          <span className="text-xs text-muted-foreground">({part.reviewCount})</span>
                        </div>
                      </div>

                      <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-lg font-bold" data-testid={`text-part-price-${part.id}`}>
                          {part.price}€
                        </span>
                        {part.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            {part.originalPrice}€
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 mb-3">
                        {part.inStock ? (
                          <Badge className="bg-chart-2 text-white text-xs">
                            En stock
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="text-xs">
                            Rupture de stock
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
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
