import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Smartphone, Laptop, Gamepad2, Check, Zap } from "lucide-react";
import smartphoneImg from "@assets/generated_images/Smartphone_product_photo_823b41b7.png";
import laptopImg from "@assets/generated_images/Laptop_product_photo_c0e644ad.png";
import controllerImg from "@assets/generated_images/Gaming_controller_product_967eb49c.png";

interface DetailedProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  image: string;
  condition: string;
  rating: number;
  reviewCount: number;
  specs: string[];
  highlights: string[];
  inStock: boolean;
  discount: number;
}

export default function DetailedProductShowcase() {
  const smartphones: DetailedProduct[] = [
    {
      id: "sp1",
      name: "iPhone 14 Pro Max 256GB",
      brand: "Apple",
      price: 899,
      originalPrice: 1199,
      image: smartphoneImg,
      condition: "Excellent état",
      rating: 4.8,
      reviewCount: 234,
      specs: ["6.7\" Super Retina XDR", "A16 Bionic", "256GB Storage", "48MP Camera"],
      highlights: ["Garantie 12 mois", "Livraison 24h", "Batterie 95%+"],
      inStock: true,
      discount: 25,
    },
    {
      id: "sp2",
      name: "Samsung Galaxy S23 Ultra",
      brand: "Samsung",
      price: 849,
      originalPrice: 1099,
      image: smartphoneImg,
      condition: "Excellent état",
      rating: 4.7,
      reviewCount: 189,
      specs: ["6.8\" Dynamic AMOLED", "Snapdragon 8 Gen 2", "512GB Storage", "200MP Camera"],
      highlights: ["S Pen inclus", "Garantie 12 mois", "Batterie 90%+"],
      inStock: true,
      discount: 23,
    },
    {
      id: "sp3",
      name: "Google Pixel 8 Pro 128GB",
      brand: "Google",
      price: 649,
      originalPrice: 849,
      image: smartphoneImg,
      condition: "Très bon état",
      rating: 4.6,
      reviewCount: 156,
      specs: ["6.7\" LTPO OLED", "Google Tensor G3", "128GB Storage", "50MP Camera"],
      highlights: ["Android pur", "Garantie 12 mois", "Photo IA"],
      inStock: true,
      discount: 24,
    },
  ];

  const computers: DetailedProduct[] = [
    {
      id: "cp1",
      name: "MacBook Pro M3 14\" 512GB",
      brand: "Apple",
      price: 1599,
      originalPrice: 1999,
      image: laptopImg,
      condition: "Excellent état",
      rating: 4.9,
      reviewCount: 312,
      specs: ["14\" Liquid Retina XDR", "Apple M3 Chip", "512GB SSD", "16GB RAM"],
      highlights: ["Clavier azerty", "Garantie 12 mois", "Batterie 95%+"],
      inStock: true,
      discount: 20,
    },
    {
      id: "cp2",
      name: "Dell XPS 15 Intel i7 1TB",
      brand: "Dell",
      price: 1299,
      originalPrice: 1699,
      image: laptopImg,
      condition: "Excellent état",
      rating: 4.7,
      reviewCount: 267,
      specs: ["15.6\" 4K OLED", "Intel i7-13700H", "1TB SSD", "32GB RAM"],
      highlights: ["Windows 11 Pro", "Garantie 12 mois", "RTX 4050"],
      inStock: true,
      discount: 24,
    },
    {
      id: "cp3",
      name: "HP Pavilion Gaming i5",
      brand: "HP",
      price: 749,
      originalPrice: 999,
      image: laptopImg,
      condition: "Bon état",
      rating: 4.5,
      reviewCount: 198,
      specs: ["15.6\" FHD 144Hz", "Intel i5-12500H", "512GB SSD", "16GB RAM"],
      highlights: ["Gaming ready", "Garantie 12 mois", "GTX 1650"],
      inStock: true,
      discount: 25,
    },
  ];

  const consoles: DetailedProduct[] = [
    {
      id: "cs1",
      name: "PlayStation 5 Console + Manette",
      brand: "Sony",
      price: 499,
      originalPrice: 649,
      image: controllerImg,
      condition: "Excellent état",
      rating: 4.8,
      reviewCount: 445,
      specs: ["825GB SSD", "4K Gaming", "Ray Tracing", "DualSense incluse"],
      highlights: ["2 manettes", "Garantie 12 mois", "Câbles inclus"],
      inStock: true,
      discount: 23,
    },
    {
      id: "cs2",
      name: "Xbox Series X 1TB",
      brand: "Microsoft",
      price: 449,
      originalPrice: 599,
      image: controllerImg,
      condition: "Excellent état",
      rating: 4.7,
      reviewCount: 389,
      specs: ["1TB SSD", "4K 120fps", "Ray Tracing", "Game Pass 3 mois"],
      highlights: ["Manette incluse", "Garantie 12 mois", "Quick Resume"],
      inStock: true,
      discount: 25,
    },
    {
      id: "cs3",
      name: "Nintendo Switch OLED",
      brand: "Nintendo",
      price: 299,
      originalPrice: 379,
      image: controllerImg,
      condition: "Excellent état",
      rating: 4.6,
      reviewCount: 521,
      specs: ["7\" OLED Display", "64GB Storage", "Portable & TV", "Joy-Cons inclus"],
      highlights: ["Support inclus", "Garantie 12 mois", "Dock HDMI"],
      inStock: true,
      discount: 21,
    },
  ];

  const renderProductSection = (title: string, icon: any, products: DetailedProduct[], bgColor: string) => {
    const Icon = icon;
    return (
      <section className={`py-16 ${bgColor}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-lg bg-primary/10">
              <Icon className="h-7 w-7 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Card
                key={product.id}
                className="group overflow-hidden hover-elevate transition-all duration-200"
                data-testid={`card-detailed-product-${product.id}`}
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-3 right-3 flex flex-col gap-2">
                      <Badge variant="secondary" className="font-semibold">
                        Populaire
                      </Badge>
                      <Badge variant="destructive" className="font-bold">
                        -{product.discount}%
                      </Badge>
                    </div>
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-chart-2 text-white">
                        {product.condition}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-3">
                      <div className="text-sm text-muted-foreground mb-1">{product.brand}</div>
                      <h3 className="font-bold text-lg mb-2" data-testid={`text-product-name-${product.id}`}>
                        {product.name}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(product.rating)
                                ? "text-chart-4 fill-chart-4"
                                : "text-muted stroke-muted"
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
                      <span className="text-sm font-semibold">{product.rating}</span>
                      <span className="text-sm text-muted-foreground">({product.reviewCount})</span>
                    </div>

                    <div className="space-y-2 mb-4">
                      {product.specs.map((spec, index) => (
                        <div key={index} className="flex items-start gap-2 text-sm">
                          <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{spec}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.highlights.map((highlight, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          <Zap className="h-3 w-3 mr-1" />
                          {highlight}
                        </Badge>
                      ))}
                    </div>

                    <div className="border-t pt-4 mb-4">
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-2xl font-bold text-primary" data-testid={`text-product-price-${product.id}`}>
                          {product.price}€
                        </span>
                        <span className="text-lg text-muted-foreground line-through">
                          {product.originalPrice}€
                        </span>
                      </div>
                      <div className="text-sm text-chart-2 font-semibold">
                        Économisez {product.originalPrice - product.price}€
                      </div>
                    </div>

                    <Button
                      className="w-full font-semibold"
                      size="lg"
                      data-testid={`button-add-to-cart-${product.id}`}
                    >
                      Ajouter au panier
                    </Button>

                    {product.inStock && (
                      <div className="text-center mt-3">
                        <Badge className="bg-chart-2 text-white text-xs">
                          En stock - Expédition 24h
                        </Badge>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  };

  return (
    <>
      {renderProductSection("Smartphones", Smartphone, smartphones, "bg-background")}
      {renderProductSection("Ordinateurs", Laptop, computers, "bg-muted/30")}
      {renderProductSection("Consoles", Gamepad2, consoles, "bg-background")}
    </>
  );
}
