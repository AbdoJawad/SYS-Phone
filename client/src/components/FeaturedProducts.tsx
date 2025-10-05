import ProductCard from "./ProductCard";
import smartphoneImg from "@assets/generated_images/Smartphone_product_photo_823b41b7.png";
import laptopImg from "@assets/generated_images/Laptop_product_photo_c0e644ad.png";
import controllerImg from "@assets/generated_images/Gaming_controller_product_967eb49c.png";
import earbudsImg from "@assets/generated_images/Wireless_earbuds_product_7c95184d.png";

export default function FeaturedProducts() {
  const products = [
    {
      id: "1",
      name: "iPhone 14 Pro Max 256GB",
      brand: "Apple",
      price: 8999,
      originalPrice: 11999,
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
      price: 15999,
      originalPrice: 18999,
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
      price: 4999,
      originalPrice: 5999,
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
      price: 1899,
      originalPrice: 2499,
      condition: "new" as const,
      rating: 4.8,
      reviewCount: 203,
      image: earbudsImg,
      inStock: true,
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Produits phares
            </h2>
            <p className="text-lg text-muted-foreground">
              Nos meilleures offres reconditionnées
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
    </section>
  );
}
