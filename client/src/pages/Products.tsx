import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SlidersHorizontal } from "lucide-react";
import type { Product } from "@shared/schema";
import smartphoneImg from "@assets/generated_images/Smartphone_product_photo_823b41b7.png";
import laptopImg from "@assets/generated_images/Laptop_product_photo_c0e644ad.png";
import controllerImg from "@assets/generated_images/Gaming_controller_product_967eb49c.png";
import earbudsImg from "@assets/generated_images/Wireless_earbuds_product_7c95184d.png";

export default function Products() {
  const [location] = useLocation();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({
    categories: [] as string[],
    brands: [] as string[],
    conditions: [] as string[],
    priceRange: [0, 2000] as [number, number],
  });

  useEffect(() => {
    const categoryMap: Record<string, string> = {
      "/smartphones": "Smartphones",
      "/ordinateurs": "Ordinateurs",
      "/consoles": "Consoles",
      "/accessoires": "Accessoires",
    };

    const category = categoryMap[location];
    if (category) {
      setFilters(prev => ({
        ...prev,
        categories: [category],
      }));
    } else {
      setFilters(prev => ({
        ...prev,
        categories: [],
      }));
    }
  }, [location]);

  const { data: dbProducts, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const mapCondition = (condition: string): "new" | "excellent" | "good" | "acceptable" => {
    const conditionMap: Record<string, "new" | "excellent" | "good" | "acceptable"> = {
      "neuf": "new",
      "excellent": "excellent",
      "bon": "good",
      "acceptable": "acceptable",
      "reconditionné": "excellent",
      "new": "new",
      "good": "good"
    };
    return conditionMap[condition.toLowerCase()] || "good";
  };

  const fallbackProducts = [
    {
      id: "1",
      name: "iPhone 14 Pro Max 256GB",
      brand: "Apple",
      category: "Smartphones",
      price: 899,
      originalPrice: 1199,
      condition: "excellent" as const,
      rating: 4.8,
      reviewCount: 127,
      image: smartphoneImg,
      inStock: true,
    },
    {
      id: "2",
      name: "MacBook Pro M3 14\" 512GB",
      brand: "Apple",
      category: "Ordinateurs",
      price: 1599,
      originalPrice: 1899,
      condition: "excellent" as const,
      rating: 4.9,
      reviewCount: 89,
      image: laptopImg,
      inStock: true,
    },
    {
      id: "3",
      name: "PlayStation 5 Console + Manette",
      brand: "Sony",
      category: "Consoles",
      price: 499,
      originalPrice: 599,
      condition: "excellent" as const,
      rating: 4.7,
      reviewCount: 156,
      image: controllerImg,
      inStock: true,
    },
    {
      id: "4",
      name: "AirPods Pro 2ème génération",
      brand: "Apple",
      category: "Accessoires",
      price: 189,
      originalPrice: 249,
      condition: "new" as const,
      rating: 4.8,
      reviewCount: 203,
      image: earbudsImg,
      inStock: true,
    },
    {
      id: "5",
      name: "Samsung Galaxy S23 Ultra 512GB",
      brand: "Samsung",
      category: "Smartphones",
      price: 749,
      originalPrice: 999,
      condition: "excellent" as const,
      rating: 4.7,
      reviewCount: 95,
      image: smartphoneImg,
      inStock: true,
    },
    {
      id: "6",
      name: "Dell XPS 15 Intel i7 1TB",
      brand: "Dell",
      category: "Ordinateurs",
      price: 1299,
      originalPrice: 1599,
      condition: "good" as const,
      rating: 4.6,
      reviewCount: 67,
      image: laptopImg,
      inStock: true,
    },
    {
      id: "7",
      name: "Xbox Series X 1TB",
      brand: "Microsoft",
      category: "Consoles",
      price: 449,
      originalPrice: 549,
      condition: "excellent" as const,
      rating: 4.8,
      reviewCount: 142,
      image: controllerImg,
      inStock: false,
    },
    {
      id: "8",
      name: "Sony WH-1000XM5",
      brand: "Sony",
      category: "Accessoires",
      price: 219,
      originalPrice: 299,
      condition: "new" as const,
      rating: 4.9,
      reviewCount: 178,
      image: earbudsImg,
      inStock: true,
    },
  ];

  const allProducts = dbProducts && dbProducts.length > 0 
    ? dbProducts.map(p => ({
        id: p.id,
        name: p.name,
        brand: p.brand,
        category: p.category,
        price: parseFloat(p.price),
        originalPrice: parseFloat(p.price) * 1.3,
        condition: mapCondition(p.condition),
        rating: 4.5,
        reviewCount: 0,
        image: p.imageUrl || smartphoneImg,
        inStock: p.stock > 0,
      }))
    : fallbackProducts;

  const categories = [
    { id: 'Smartphones', label: 'Smartphones', count: allProducts.filter(p => p.category === 'Smartphones').length },
    { id: 'Ordinateurs', label: 'Ordinateurs', count: allProducts.filter(p => p.category === 'Ordinateurs').length },
    { id: 'Consoles', label: 'Consoles', count: allProducts.filter(p => p.category === 'Consoles').length },
    { id: 'Accessoires', label: 'Accessoires', count: allProducts.filter(p => p.category === 'Accessoires').length },
  ];

  const applyFilters = () => {
    let filtered = allProducts;

    if (filters.categories.length > 0) {
      filtered = filtered.filter(p => filters.categories.includes(p.category));
    }

    if (filters.brands.length > 0) {
      filtered = filtered.filter(p => filters.brands.includes(p.brand.toLowerCase()));
    }

    if (filters.conditions.length > 0) {
      filtered = filtered.filter(p => filters.conditions.includes(p.condition));
    }

    filtered = filtered.filter(p => 
      p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    return filtered;
  };

  const products = applyFilters();

  const brands = [
    { id: 'apple', label: 'Apple', count: 89 },
    { id: 'samsung', label: 'Samsung', count: 76 },
    { id: 'huawei', label: 'Huawei', count: 45 },
    { id: 'xiaomi', label: 'Xiaomi', count: 34 },
    { id: 'oppo', label: 'Oppo', count: 28 },
    { id: 'sony', label: 'Sony', count: 21 },
  ];

  const conditions = [
    { id: 'new', label: 'Neuf', count: 45 },
    { id: 'excellent', label: 'Excellent état', count: 123 },
    { id: 'good', label: 'Bon état', count: 89 },
    { id: 'acceptable', label: 'État acceptable', count: 56 },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="border-b bg-muted/30">
          <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Tous les produits
            </h1>
            <p className="text-muted-foreground">
              {isLoading ? "Chargement..." : `${products.length} produits disponibles`}
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-24">
                <FilterSidebar
                  categories={categories}
                  brands={brands}
                  conditions={conditions}
                  priceRange={[0, 2000]}
                  initialFilters={filters}
                  onFiltersChange={setFilters}
                />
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
                      <SelectItem value="newest">Plus récent</SelectItem>
                      <SelectItem value="rating">Meilleures notes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    {...product}
                    onAddToCart={() => console.log('Add to cart:', product.id)}
                    onToggleWishlist={() => console.log('Toggle wishlist:', product.id)}
                    onQuickView={() => console.log('Quick view:', product.id)}
                  />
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
