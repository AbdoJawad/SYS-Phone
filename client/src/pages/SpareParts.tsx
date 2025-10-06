import { useState } from "react";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { SlidersHorizontal, Cpu, Battery, Monitor, Camera, HardDrive, MemoryStick, Gamepad } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";

interface SparePartDB {
  id: string;
  name: string;
  category: string;
  type: string;
  imageUrl: string;
  price: string;
  originalPrice?: string;
  compatibility: string;
  inStock: boolean;
  stockQuantity: number;
  description: string;
}

interface SparePart {
  id: string;
  name: string;
  category: string;
  type: string;
  icon: any;
  imageUrl: string;
  price: number;
  originalPrice?: number;
  compatibility: string[];
  inStock: boolean;
  rating: number;
  reviewCount: number;
  popular?: boolean;
}

const typeIconMap: Record<string, any> = {
  "Écran": Monitor,
  "Batterie": Battery,
  "Connecteur": Cpu,
  "Caméra": Camera,
  "Châssis": HardDrive,
  "Bouton": Cpu,
  "Haut-parleur": Cpu,
  "Vibreur": Cpu,
};

export default function SpareParts() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const { data: sparePartsDB, isLoading } = useQuery<SparePartDB[]>({
    queryKey: ["/api/spare-parts"],
  });

  const spareParts: SparePart[] = (sparePartsDB || []).map((part, index) => ({
    id: part.id,
    name: part.name,
    category: part.category,
    type: part.type,
    icon: typeIconMap[part.type] || Monitor,
    imageUrl: part.imageUrl,
    price: parseFloat(part.price),
    originalPrice: part.originalPrice ? parseFloat(part.originalPrice) : undefined,
    compatibility: part.compatibility.split(",").map(s => s.trim()),
    inStock: part.inStock,
    rating: 4.5 + Math.random() * 0.4,
    reviewCount: Math.floor(100 + Math.random() * 200),
    popular: index < 3,
  }));

  const oldSpareParts_unused: SparePart[] = [
    {
      id: "sp1",
      name: "Écran LCD iPhone 13/14",
      category: "Smartphone",
      type: "Écran",
      icon: Monitor,
      imageUrl: "https://images.unsplash.com/photo-1592286927505-b7c7ff0a5875?w=400&h=300&fit=crop",
      price: 89,
      originalPrice: 119,
      compatibility: ["iPhone 13", "iPhone 14"],
      inStock: true,
      rating: 4.8,
      reviewCount: 145,
      popular: true,
    },
    {
      id: "sp2",
      name: "Écran OLED iPhone 14 Pro Max",
      category: "Smartphone",
      type: "Écran",
      icon: Monitor,
      imageUrl: "https://images.unsplash.com/photo-1621768216002-5ac171876625?w=400&h=300&fit=crop",
      price: 149,
      originalPrice: 199,
      compatibility: ["iPhone 14 Pro", "iPhone 14 Pro Max"],
      inStock: true,
      rating: 4.9,
      reviewCount: 198,
      popular: true,
    },
    {
      id: "sp3",
      name: "Écran Samsung Galaxy S23 Ultra",
      category: "Smartphone",
      type: "Écran",
      icon: Monitor,
      imageUrl: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=300&fit=crop",
      price: 95,
      originalPrice: 129,
      compatibility: ["Galaxy S23 Ultra"],
      inStock: true,
      rating: 4.7,
      reviewCount: 134,
    },
    {
      id: "sp4",
      name: "Batterie Samsung Galaxy S21/S22",
      category: "Smartphone",
      type: "Batterie",
      icon: Battery,
      imageUrl: "https://images.unsplash.com/photo-1609592783224-951d380d4b32?w=400&h=300&fit=crop",
      price: 35,
      originalPrice: 49,
      compatibility: ["Galaxy S21", "Galaxy S22", "Galaxy S22+"],
      inStock: true,
      rating: 4.7,
      reviewCount: 289,
      popular: true,
    },
    {
      id: "sp5",
      name: "Batterie iPhone 13/14 Standard",
      category: "Smartphone",
      type: "Batterie",
      icon: Battery,
      imageUrl: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&h=300&fit=crop",
      price: 45,
      originalPrice: 65,
      compatibility: ["iPhone 13", "iPhone 14"],
      inStock: true,
      rating: 4.8,
      reviewCount: 356,
      popular: true,
    },
    {
      id: "sp6",
      name: "Batterie Google Pixel 7/8",
      category: "Smartphone",
      type: "Batterie",
      icon: Battery,
      imageUrl: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=300&fit=crop",
      price: 39,
      originalPrice: 55,
      compatibility: ["Pixel 7", "Pixel 8"],
      inStock: true,
      rating: 4.6,
      reviewCount: 167,
    },
    {
      id: "sp7",
      name: "Caméra arrière iPhone 14 Pro",
      category: "Smartphone",
      type: "Caméra",
      icon: Camera,
      imageUrl: "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=400&h=300&fit=crop",
      price: 120,
      originalPrice: 159,
      compatibility: ["iPhone 14 Pro", "iPhone 14 Pro Max"],
      inStock: true,
      rating: 4.9,
      reviewCount: 234,
      popular: true,
    },
    {
      id: "sp8",
      name: "Caméra Samsung Galaxy S23",
      category: "Smartphone",
      type: "Caméra",
      icon: Camera,
      imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
      price: 85,
      originalPrice: 115,
      compatibility: ["Galaxy S23", "Galaxy S23+"],
      inStock: true,
      rating: 4.6,
      reviewCount: 145,
    },
    {
      id: "sp9",
      name: "Caméra Google Pixel 8 Pro",
      category: "Smartphone",
      type: "Caméra",
      icon: Camera,
      imageUrl: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop",
      price: 110,
      originalPrice: 149,
      compatibility: ["Pixel 8 Pro"],
      inStock: true,
      rating: 4.7,
      reviewCount: 98,
    },
    {
      id: "cp1",
      name: "RAM DDR4 16GB 3200MHz",
      category: "Ordinateur",
      type: "Mémoire",
      icon: MemoryStick,
      imageUrl: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&h=300&fit=crop",
      price: 65,
      originalPrice: 89,
      compatibility: ["Dell", "HP", "Lenovo", "Asus"],
      inStock: true,
      rating: 4.9,
      reviewCount: 534,
      popular: true,
    },
    {
      id: "cp2",
      name: "RAM DDR5 32GB 4800MHz",
      category: "Ordinateur",
      type: "Mémoire",
      icon: MemoryStick,
      imageUrl: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=400&h=300&fit=crop",
      price: 129,
      originalPrice: 169,
      compatibility: ["PC Gaming", "Workstation"],
      inStock: true,
      rating: 4.8,
      reviewCount: 312,
      popular: true,
    },
    {
      id: "cp3",
      name: "RAM DDR4 8GB 2666MHz",
      category: "Ordinateur",
      type: "Mémoire",
      icon: MemoryStick,
      imageUrl: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop",
      price: 35,
      originalPrice: 49,
      compatibility: ["Dell", "HP", "Lenovo"],
      inStock: true,
      rating: 4.6,
      reviewCount: 445,
    },
    {
      id: "cp4",
      name: "SSD 1TB NVMe M.2 Gen4",
      category: "Ordinateur",
      type: "Stockage",
      icon: HardDrive,
      imageUrl: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=300&fit=crop",
      price: 95,
      originalPrice: 129,
      compatibility: ["MacBook Pro", "PC Portable", "Desktop"],
      inStock: true,
      rating: 4.9,
      reviewCount: 678,
      popular: true,
    },
    {
      id: "cp5",
      name: "SSD 512GB NVMe M.2",
      category: "Ordinateur",
      type: "Stockage",
      icon: HardDrive,
      imageUrl: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=400&h=300&fit=crop",
      price: 55,
      originalPrice: 75,
      compatibility: ["PC Portable", "Desktop PC"],
      inStock: true,
      rating: 4.7,
      reviewCount: 489,
      popular: true,
    },
    {
      id: "cp6",
      name: "SSD 2TB SATA 2.5\"",
      category: "Ordinateur",
      type: "Stockage",
      icon: HardDrive,
      imageUrl: "https://images.unsplash.com/photo-1628557119934-942a8e500f9d?w=400&h=300&fit=crop",
      price: 139,
      originalPrice: 189,
      compatibility: ["PC Desktop", "PC Portable"],
      inStock: true,
      rating: 4.8,
      reviewCount: 356,
    },
    {
      id: "cp7",
      name: "Écran MacBook Pro 13\" Retina",
      category: "Ordinateur",
      type: "Écran",
      icon: Monitor,
      imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop",
      price: 450,
      originalPrice: 599,
      compatibility: ["MacBook Pro 13\" M1/M2"],
      inStock: true,
      rating: 4.8,
      reviewCount: 198,
      popular: true,
    },
    {
      id: "cp8",
      name: "Écran MacBook Air 13\" M1/M2",
      category: "Ordinateur",
      type: "Écran",
      icon: Monitor,
      imageUrl: "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=400&h=300&fit=crop",
      price: 399,
      originalPrice: 549,
      compatibility: ["MacBook Air 13\" M1/M2"],
      inStock: true,
      rating: 4.7,
      reviewCount: 167,
    },
    {
      id: "cp9",
      name: "Écran Dell XPS 15\" 4K",
      category: "Ordinateur",
      type: "Écran",
      icon: Monitor,
      imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",
      price: 329,
      originalPrice: 449,
      compatibility: ["Dell XPS 15 9500/9510/9520"],
      inStock: true,
      rating: 4.6,
      reviewCount: 134,
    },
    {
      id: "cs1",
      name: "Manette DualSense PS5",
      category: "Console",
      type: "Manette",
      icon: Gamepad,
      imageUrl: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=300&fit=crop",
      price: 59,
      originalPrice: 79,
      compatibility: ["PlayStation 5"],
      inStock: true,
      rating: 4.8,
      reviewCount: 567,
      popular: true,
    },
    {
      id: "cs2",
      name: "Manette Xbox Series X/S",
      category: "Console",
      type: "Manette",
      icon: Gamepad,
      imageUrl: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&h=300&fit=crop",
      price: 49,
      originalPrice: 69,
      compatibility: ["Xbox Series X", "Xbox Series S"],
      inStock: true,
      rating: 4.7,
      reviewCount: 489,
      popular: true,
    },
    {
      id: "cs3",
      name: "Joy-Con Nintendo Switch",
      category: "Console",
      type: "Manette",
      icon: Gamepad,
      imageUrl: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&h=300&fit=crop",
      price: 65,
      originalPrice: 89,
      compatibility: ["Nintendo Switch", "Switch OLED"],
      inStock: true,
      rating: 4.6,
      reviewCount: 423,
    },
    {
      id: "cs4",
      name: "SSD PS5 1TB NVMe",
      category: "Console",
      type: "Stockage",
      icon: HardDrive,
      imageUrl: "https://images.unsplash.com/photo-1622297845775-5ff3fef71d13?w=400&h=300&fit=crop",
      price: 99,
      originalPrice: 139,
      compatibility: ["PlayStation 5"],
      inStock: true,
      rating: 4.9,
      reviewCount: 345,
      popular: true,
    },
    {
      id: "cs5",
      name: "Carte SD 512GB Switch",
      category: "Console",
      type: "Stockage",
      icon: HardDrive,
      imageUrl: "https://images.unsplash.com/photo-1590508743408-e2f73426c48e?w=400&h=300&fit=crop",
      price: 55,
      originalPrice: 79,
      compatibility: ["Nintendo Switch", "Switch OLED", "Switch Lite"],
      inStock: true,
      rating: 4.7,
      reviewCount: 678,
      popular: true,
    },
    {
      id: "cs6",
      name: "SSD Xbox Series 1TB",
      category: "Console",
      type: "Stockage",
      icon: HardDrive,
      imageUrl: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=400&h=300&fit=crop",
      price: 159,
      originalPrice: 219,
      compatibility: ["Xbox Series X", "Xbox Series S"],
      inStock: true,
      rating: 4.8,
      reviewCount: 289,
    },
    {
      id: "cs7",
      name: "Ventilateur PS5 interne",
      category: "Console",
      type: "Composant",
      icon: Cpu,
      imageUrl: "https://images.unsplash.com/photo-1626453616794-888d3a554c28?w=400&h=300&fit=crop",
      price: 35,
      originalPrice: 49,
      compatibility: ["PlayStation 5"],
      inStock: true,
      rating: 4.6,
      reviewCount: 234,
    },
    {
      id: "cs8",
      name: "Lecteur Blu-ray PS5",
      category: "Console",
      type: "Composant",
      icon: Monitor,
      imageUrl: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=300&fit=crop",
      price: 89,
      originalPrice: 119,
      compatibility: ["PlayStation 5"],
      inStock: false,
      rating: 4.7,
      reviewCount: 167,
    },
    {
      id: "cs9",
      name: "Dock Nintendo Switch OLED",
      category: "Console",
      type: "Accessoire",
      icon: Monitor,
      imageUrl: "https://images.unsplash.com/photo-1585399488635-4f2d0683df1e?w=400&h=300&fit=crop",
      price: 45,
      originalPrice: 65,
      compatibility: ["Nintendo Switch OLED"],
      inStock: true,
      rating: 4.5,
      reviewCount: 312,
    },
  ];

  const categories = [
    { id: "smartphone", label: "Smartphone", count: 9 },
    { id: "ordinateur", label: "Ordinateur", count: 9 },
    { id: "console", label: "Console", count: 9 },
  ];

  const types = [
    { id: "ecran", label: "Écran", count: 6 },
    { id: "batterie", label: "Batterie", count: 3 },
    { id: "stockage", label: "Stockage", count: 6 },
    { id: "memoire", label: "Mémoire", count: 3 },
    { id: "camera", label: "Caméra", count: 3 },
    { id: "manette", label: "Manette", count: 3 },
    { id: "composant", label: "Composant", count: 2 },
    { id: "accessoire", label: "Accessoire", count: 1 },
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

  const handleAddToCart = (part: SparePart) => {
    addToCart({
      id: part.id,
      name: part.name,
      price: part.price,
      imageUrl: part.imageUrl,
      category: part.category,
      brand: "Generic",
      condition: "new",
      stock: 10,
    }, 1);
    
    toast({
      title: "Ajouté au panier",
      description: `${part.name} a été ajouté à votre panier`,
    });
  };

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
              {spareParts.length} pièces disponibles pour smartphones, ordinateurs et consoles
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
                    <CardContent className="p-0">
                      <div 
                        className="relative aspect-[3/4] overflow-hidden bg-muted cursor-pointer"
                        onClick={() => setLocation(`/spare-part/${part.id}`)}
                        data-testid={`link-spare-part-${part.id}`}
                      >
                        <img
                          src={part.imageUrl}
                          alt={part.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          data-testid={`img-part-${part.id}`}
                        />
                        <div className="absolute top-2 right-2 flex flex-col gap-1 items-end">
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

                      <div className="p-4">
                        <div className="mb-3">
                          <Badge variant="outline" className="text-xs mb-2">
                            {part.category}
                          </Badge>
                          <h3 className="font-semibold text-sm mb-2 min-h-[2.5rem]" data-testid={`text-part-name-${part.id}`}>
                            {part.name}
                          </h3>
                          <div className="text-xs text-muted-foreground mb-3">
                            Compatible: {part.compatibility.slice(0, 2).join(", ")}
                            {part.compatibility.length > 2 && "..."}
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
                          onClick={() => handleAddToCart(part)}
                          data-testid={`button-add-part-${part.id}`}
                        >
                          {part.inStock ? "Ajouter au panier" : "Indisponible"}
                        </Button>
                      </div>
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
