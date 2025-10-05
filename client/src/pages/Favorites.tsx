import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart, Trash2, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import smartphoneImg from "@assets/generated_images/Smartphone_product_photo_823b41b7.png";
import laptopImg from "@assets/generated_images/Laptop_product_photo_c0e644ad.png";

interface FavoriteProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  image: string;
  condition: string;
  rating: number;
  inStock: boolean;
  discount: number;
}

export default function Favorites() {
  const { toast } = useToast();
  const [favorites, setFavorites] = useState<FavoriteProduct[]>([
    {
      id: "fav1",
      name: "iPhone 14 Pro Max 256GB",
      brand: "Apple",
      price: 899,
      originalPrice: 1199,
      image: smartphoneImg,
      condition: "Excellent état",
      rating: 4.8,
      inStock: true,
      discount: 25,
    },
    {
      id: "fav2",
      name: "MacBook Pro M3 14\" 512GB",
      brand: "Apple",
      price: 1599,
      originalPrice: 1999,
      image: laptopImg,
      condition: "Comme neuf",
      rating: 4.9,
      inStock: true,
      discount: 20,
    },
  ]);

  const removeFavorite = (id: string) => {
    setFavorites(favorites.filter(item => item.id !== id));
    toast({
      title: "Retiré des favoris",
      description: "Le produit a été retiré de votre liste de favoris",
    });
  };

  const addToCart = (product: FavoriteProduct) => {
    toast({
      title: "Ajouté au panier",
      description: `${product.name} a été ajouté à votre panier`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="border-b bg-muted/30">
          <div className="container mx-auto px-4 py-12">
            <div className="flex items-center gap-3 mb-2">
              <Heart className="h-8 w-8 text-primary fill-primary" />
              <h1 className="text-3xl md:text-4xl font-bold">
                Mes Favoris
              </h1>
            </div>
            <p className="text-lg text-muted-foreground">
              {favorites.length} {favorites.length === 1 ? 'produit' : 'produits'} dans votre liste de favoris
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          {favorites.length === 0 ? (
            <div className="text-center py-16">
              <Heart className="h-24 w-24 mx-auto mb-6 text-muted-foreground/30" />
              <h2 className="text-2xl font-semibold mb-3">Aucun favori pour le moment</h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Commencez à ajouter des produits à votre liste de favoris pour les retrouver facilement plus tard
              </p>
              <Button asChild data-testid="button-browse-products">
                <a href="/products">Découvrir nos produits</a>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favorites.map((product) => (
                <Card key={product.id} className="group relative overflow-hidden" data-testid={`card-favorite-${product.id}`}>
                  <div className="absolute top-3 right-3 z-10">
                    <Button
                      size="icon"
                      variant="secondary"
                      className="h-9 w-9 rounded-full shadow-md"
                      onClick={() => removeFavorite(product.id)}
                      data-testid={`button-remove-favorite-${product.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  {product.discount > 0 && (
                    <div className="absolute top-3 left-3 z-10">
                      <Badge variant="destructive" className="font-semibold">
                        -{product.discount}%
                      </Badge>
                    </div>
                  )}

                  <CardContent className="p-0">
                    <div className="aspect-square overflow-hidden bg-muted/30">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-4 space-y-3">
                      <div>
                        <div className="text-xs font-medium text-muted-foreground mb-1">
                          {product.brand}
                        </div>
                        <h3 className="font-semibold line-clamp-2 mb-2">
                          {product.name}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-primary text-primary" />
                          <span className="text-sm font-medium">{product.rating}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {product.condition}
                        </Badge>
                      </div>

                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-primary">
                          {product.price}€
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-sm text-muted-foreground line-through">
                            {product.originalPrice}€
                          </span>
                        )}
                      </div>

                      {product.inStock ? (
                        <Badge variant="secondary" className="text-xs">
                          En stock
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-xs">
                          Rupture de stock
                        </Badge>
                      )}

                      <Button
                        className="w-full gap-2"
                        disabled={!product.inStock}
                        onClick={() => addToCart(product)}
                        data-testid={`button-add-to-cart-${product.id}`}
                      >
                        <ShoppingCart className="h-4 w-4" />
                        Ajouter au panier
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
