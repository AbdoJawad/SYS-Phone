import ProductCard from "./ProductCard";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import smartphoneImg from "@assets/generated_images/Smartphone_product_photo_823b41b7.png";
import laptopImg from "@assets/generated_images/Laptop_product_photo_c0e644ad.png";
import controllerImg from "@assets/generated_images/Gaming_controller_product_967eb49c.png";
import earbudsImg from "@assets/generated_images/Wireless_earbuds_product_7c95184d.png";

export default function FeaturedProducts() {
  const { addToCart, toggleFavorite, isFavorite } = useCart();
  const { toast } = useToast();
  const products = [
    {
      id: "1",
      name: "iPhone 14 Pro Max 256GB",
      brand: "Apple",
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
      price: 189,
      originalPrice: 249,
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
              isFavorite={isFavorite(product.id)}
              onAddToCart={() => {
                addToCart({
                  id: product.id,
                  name: product.name,
                  brand: product.brand,
                  price: product.price,
                  image: product.image,
                });
                toast({
                  title: "Ajouté au panier",
                  description: `${product.name} a été ajouté à votre panier`,
                });
              }}
              onToggleWishlist={() => {
                const wasFavorite = isFavorite(product.id);
                toggleFavorite(product.id);
                toast({
                  title: wasFavorite ? "Retiré des favoris" : "Ajouté aux favoris",
                  description: wasFavorite 
                    ? `${product.name} a été retiré de vos favoris`
                    : `${product.name} a été ajouté à vos favoris`,
                });
              }}
              onQuickView={() => console.log('Quick view:', product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
