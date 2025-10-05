import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import smartphoneImg from "@assets/generated_images/Smartphone_product_photo_823b41b7.png";
import laptopImg from "@assets/generated_images/Laptop_product_photo_c0e644ad.png";

interface CartItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  condition: string;
  quantity: number;
  inStock: boolean;
}

export default function Cart() {
  const { toast } = useToast();
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: "cart1",
      name: "iPhone 14 Pro Max 256GB",
      brand: "Apple",
      price: 899,
      image: smartphoneImg,
      condition: "Excellent état",
      quantity: 1,
      inStock: true,
    },
    {
      id: "cart2",
      name: "MacBook Pro M3 14\" 512GB",
      brand: "Apple",
      price: 1599,
      image: laptopImg,
      condition: "Comme neuf",
      quantity: 1,
      inStock: true,
    },
  ]);

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(items =>
      items.map(item => {
        if (item.id === id) {
          const newQuantity = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id));
    toast({
      title: "Produit retiré",
      description: "Le produit a été retiré de votre panier",
    });
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 9.90;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="border-b bg-muted/30">
          <div className="container mx-auto px-4 py-12">
            <div className="flex items-center gap-3 mb-2">
              <ShoppingCart className="h-8 w-8 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold">
                Mon Panier
              </h1>
            </div>
            <p className="text-lg text-muted-foreground">
              {cartItems.length} {cartItems.length === 1 ? 'article' : 'articles'} dans votre panier
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingCart className="h-24 w-24 mx-auto mb-6 text-muted-foreground/30" />
              <h2 className="text-2xl font-semibold mb-3">Votre panier est vide</h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Découvrez nos produits reconditionnés et ajoutez-les à votre panier
              </p>
              <Button asChild data-testid="button-browse-products">
                <a href="/products">Découvrir nos produits</a>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id} data-testid={`card-cart-item-${item.id}`}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-muted/30">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between gap-4 mb-2">
                            <div>
                              <div className="text-xs font-medium text-muted-foreground mb-1">
                                {item.brand}
                              </div>
                              <h3 className="font-semibold line-clamp-2">
                                {item.name}
                              </h3>
                            </div>
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => removeItem(item.id)}
                              data-testid={`button-remove-item-${item.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>

                          <Badge variant="outline" className="text-xs mb-3">
                            {item.condition}
                          </Badge>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 border rounded-lg">
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, -1)}
                                disabled={item.quantity <= 1}
                                data-testid={`button-decrease-${item.id}`}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="text-sm font-medium w-8 text-center" data-testid={`text-quantity-${item.id}`}>
                                {item.quantity}
                              </span>
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, 1)}
                                data-testid={`button-increase-${item.id}`}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>

                            <div className="text-xl font-bold text-primary">
                              {(item.price * item.quantity).toFixed(2)}€
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="lg:col-span-1">
                <Card className="sticky top-4">
                  <CardHeader>
                    <CardTitle>Résumé de la commande</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Sous-total</span>
                        <span className="font-medium">{subtotal.toFixed(2)}€</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Livraison</span>
                        <span className="font-medium">
                          {shipping === 0 ? (
                            <span className="text-green-600">Gratuit</span>
                          ) : (
                            `${shipping.toFixed(2)}€`
                          )}
                        </span>
                      </div>
                      {subtotal < 500 && (
                        <p className="text-xs text-muted-foreground">
                          Ajoutez {(500 - subtotal).toFixed(2)}€ pour la livraison gratuite
                        </p>
                      )}
                    </div>

                    <Separator />

                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-primary" data-testid="text-total">{total.toFixed(2)}€</span>
                    </div>

                    <Button size="lg" className="w-full gap-2" data-testid="button-checkout">
                      Commander
                      <ArrowRight className="h-4 w-4" />
                    </Button>

                    <Separator />

                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <ShieldCheck className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <div className="text-sm">
                          <div className="font-medium">Garantie 12 mois</div>
                          <div className="text-muted-foreground text-xs">Sur tous nos produits</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Truck className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <div className="text-sm">
                          <div className="font-medium">Livraison gratuite</div>
                          <div className="text-muted-foreground text-xs">À partir de 500€</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <RotateCcw className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <div className="text-sm">
                          <div className="font-medium">Retour 14 jours</div>
                          <div className="text-muted-foreground text-xs">Satisfait ou remboursé</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
