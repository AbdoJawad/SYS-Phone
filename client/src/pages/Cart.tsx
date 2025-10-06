import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/context/CartContext";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { Product } from "@shared/schema";

interface SparePartDB {
  id: string;
  name: string;
  stockQuantity: number;
}

export default function Cart() {
  const { toast } = useToast();
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  const { data: products } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: spareParts } = useQuery<SparePartDB[]>({
    queryKey: ["/api/spare-parts"],
  });

  const handleRemoveItem = (id: string, name: string) => {
    removeFromCart(id);
    toast({
      title: "Produit retiré",
      description: `${name} a été retiré de votre panier`,
    });
  };

  const handleUpdateQuantity = (id: string, newQuantity: number, productName: string) => {
    if (newQuantity < 1) {
      return;
    }

    const product = products?.find(p => p.id === id);
    const sparePart = spareParts?.find(sp => sp.id === id);
    const maxStock = product?.stock || sparePart?.stockQuantity || 999;

    if (newQuantity > maxStock) {
      toast({
        title: "Stock insuffisant",
        description: `Seulement ${maxStock} unité${maxStock > 1 ? 's' : ''} disponible${maxStock > 1 ? 's' : ''} pour ${productName}`,
        variant: "destructive",
      });
      return;
    }

    updateQuantity(id, newQuantity);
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
                <Link href="/products">Découvrir nos produits</Link>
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
                              onClick={() => handleRemoveItem(item.id, item.name)}
                              data-testid={`button-remove-item-${item.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>

                          <div className="flex items-center justify-between mt-4">
                            <div className="flex items-center gap-2 border rounded-lg">
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8"
                                onClick={() => handleUpdateQuantity(item.id, item.quantity - 1, item.name)}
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
                                onClick={() => handleUpdateQuantity(item.id, item.quantity + 1, item.name)}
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
