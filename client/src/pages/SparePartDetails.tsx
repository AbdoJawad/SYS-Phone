import { useParams, useLocation } from "wouter";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, ArrowLeft, Star } from "lucide-react";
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

export default function SparePartDetails() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { addToCart, toggleFavorite, favoriteIds, cartItems } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const { data: partDB, isLoading } = useQuery<SparePartDB>({
    queryKey: ["/api/spare-parts", id],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p>Chargement...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!partDB) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Pièce non trouvée</h1>
            <Button onClick={() => setLocation("/pieces-detachees")}>
              Retour aux pièces détachées
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const price = parseFloat(partDB.price);
  const originalPrice = partDB.originalPrice ? parseFloat(partDB.originalPrice) : undefined;
  const compatibility = partDB.compatibility.split(",").map(s => s.trim());
  
  const isFavorite = favoriteIds.has(partDB.id);
  const discount = originalPrice 
    ? Math.round(((originalPrice - price) / originalPrice) * 100) 
    : 0;

  const handleAddToCart = () => {
    const existingItem = cartItems.find(item => item.id === partDB.id);
    const currentCartQuantity = existingItem ? existingItem.quantity : 0;
    const totalQuantity = currentCartQuantity + quantity;
    
    if (totalQuantity > partDB.stockQuantity) {
      toast({
        title: "Stock insuffisant",
        description: `Seulement ${partDB.stockQuantity} unité${partDB.stockQuantity > 1 ? 's' : ''} disponible${partDB.stockQuantity > 1 ? 's' : ''}. Vous en avez déjà ${currentCartQuantity} dans votre panier.`,
        variant: "destructive",
      });
      return;
    }
    
    addToCart({
      id: partDB.id,
      name: partDB.name,
      price: price,
      image: partDB.imageUrl,
      brand: "Generic",
    }, quantity);
    
    toast({
      title: "Ajouté au panier",
      description: `${quantity}x ${partDB.name} ajouté${quantity > 1 ? 's' : ''} à votre panier`,
    });
  };

  const handleToggleFavorite = () => {
    toggleFavorite(partDB.id);
    toast({
      title: isFavorite ? "Retiré des favoris" : "Ajouté aux favoris",
      description: isFavorite 
        ? `${partDB.name} a été retiré de vos favoris`
        : `${partDB.name} a été ajouté à vos favoris`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <Button
            variant="ghost"
            onClick={() => setLocation("/pieces-detachees")}
            className="mb-6 hover-elevate active-elevate-2"
            data-testid="button-back"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour aux pièces détachées
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <Card>
                <CardContent className="p-0">
                  <div className="relative aspect-[3/4] bg-muted overflow-hidden rounded-lg">
                    <img
                      src={partDB.imageUrl}
                      alt={partDB.name}
                      className="w-full h-full object-cover"
                      data-testid="img-spare-part-detail"
                    />
                    {discount > 0 && (
                      <Badge className="absolute top-4 right-4 z-10" variant="destructive" data-testid="badge-discount">
                        -{discount}%
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <div>
                <Badge variant="outline" className="mb-3">
                  {partDB.category} - {partDB.type}
                </Badge>
                <h1 className="text-3xl font-bold mb-4" data-testid="text-spare-part-name">
                  {partDB.name}
                </h1>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < 4
                            ? "text-chart-4 fill-chart-4"
                            : "text-muted stroke-muted"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    4.5 (150+ avis)
                  </span>
                </div>

                <p className="text-muted-foreground mb-6">{partDB.description}</p>

                <div className="mb-6">
                  <h3 className="font-semibold mb-2">Compatibilité</h3>
                  <div className="flex flex-wrap gap-2">
                    {compatibility.map((device, index) => (
                      <Badge key={index} variant="secondary">
                        {device}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-baseline gap-3">
                      <span className="text-3xl font-bold" data-testid="text-spare-part-price">
                        {price}€
                      </span>
                      {originalPrice && (
                        <span className="text-xl text-muted-foreground line-through">
                          {originalPrice}€
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      {partDB.inStock ? (
                        <Badge className="bg-chart-2 text-white">En stock</Badge>
                      ) : (
                        <Badge variant="secondary">Rupture de stock</Badge>
                      )}
                      <span className="text-sm text-muted-foreground" data-testid="text-stock-quantity">
                        {partDB.stockQuantity} unité{partDB.stockQuantity > 1 ? 's' : ''} disponible{partDB.stockQuantity > 1 ? 's' : ''}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <label className="text-sm font-medium">Quantité:</label>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          disabled={!partDB.inStock}
                          data-testid="button-decrease-quantity"
                        >
                          -
                        </Button>
                        <span className="w-12 text-center font-medium" data-testid="text-quantity">
                          {quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setQuantity(Math.min(partDB.stockQuantity, quantity + 1))}
                          disabled={!partDB.inStock || quantity >= partDB.stockQuantity}
                          data-testid="button-increase-quantity"
                        >
                          +
                        </Button>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        className="flex-1"
                        onClick={handleAddToCart}
                        disabled={!partDB.inStock}
                        data-testid="button-add-to-cart"
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Ajouter au panier
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={handleToggleFavorite}
                        data-testid="button-toggle-favorite"
                      >
                        <Heart
                          className={`h-5 w-5 ${isFavorite ? "fill-primary text-primary" : ""}`}
                        />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
