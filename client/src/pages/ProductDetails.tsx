import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Heart,
  ShoppingCart,
  Star,
  Shield,
  Truck,
  RotateCcw,
  Check,
  StarHalf,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Product, Review, User } from "@shared/schema";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import smartphoneImg from "@assets/generated_images/Smartphone_product_photo_823b41b7.png";
import laptopImg from "@assets/generated_images/Laptop_product_photo_c0e644ad.png";
import controllerImg from "@assets/generated_images/Gaming_controller_product_967eb49c.png";
import earbudsImg from "@assets/generated_images/Wireless_earbuds_product_7c95184d.png";

const fallbackProducts = [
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
    images: [smartphoneImg, smartphoneImg, smartphoneImg, smartphoneImg],
    inStock: true,
    stock: 10,
    description:
      "iPhone 14 Pro Max reconditionné en excellent état. Écran Super Retina XDR de 6,7 pouces, puce A16 Bionic ultra-rapide, appareil photo professionnel 48 Mpx.",
    specs: [
      { label: "Écran", value: "6.7\" Super Retina XDR OLED" },
      { label: "Processeur", value: "Apple A16 Bionic" },
      { label: "Stockage", value: "256 GB" },
      { label: "RAM", value: "6 GB" },
      { label: "Batterie", value: "4323 mAh" },
      { label: "Appareil photo", value: "48 MP + 12 MP + 12 MP" },
    ],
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
    images: [laptopImg, laptopImg, laptopImg, laptopImg],
    inStock: true,
    stock: 5,
    description:
      "MacBook Pro 14 pouces avec puce M3. Performance exceptionnelle pour les professionnels créatifs. Reconditionné avec garantie complète.",
    specs: [
      { label: "Écran", value: "14.2\" Liquid Retina XDR" },
      { label: "Processeur", value: "Apple M3 (8-core CPU)" },
      { label: "Stockage", value: "512 GB SSD" },
      { label: "RAM", value: "16 GB" },
      { label: "GPU", value: "10-core GPU" },
      { label: "Batterie", value: "Jusqu'à 17 heures" },
    ],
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
    images: [controllerImg, controllerImg, controllerImg, controllerImg],
    inStock: true,
    stock: 8,
    description:
      "Console PlayStation 5 reconditionnée avec manette DualSense. Vivez une expérience de jeu nouvelle génération avec chargement ultra-rapide.",
    specs: [
      { label: "Processeur", value: "AMD Zen 2, 8 cores" },
      { label: "GPU", value: "AMD RDNA 2, 10.28 TFlops" },
      { label: "Stockage", value: "825 GB SSD" },
      { label: "RAM", value: "16 GB GDDR6" },
      { label: "Résolution", value: "4K / 120 Hz" },
      { label: "Ray Tracing", value: "Oui" },
    ],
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
    images: [earbudsImg, earbudsImg, earbudsImg, earbudsImg],
    inStock: true,
    stock: 15,
    description:
      "AirPods Pro neufs avec réduction active du bruit de nouvelle génération. Audio spatial personnalisé et autonomie améliorée.",
    specs: [
      { label: "Puce", value: "Apple H2" },
      { label: "Réduction de bruit", value: "Active (jusqu'à 2x)" },
      { label: "Audio spatial", value: "Oui, personnalisé" },
      { label: "Autonomie", value: "6h (30h avec boîtier)" },
      { label: "Résistance", value: "IPX4 (eau et sueur)" },
      { label: "Charge", value: "USB-C, MagSafe, Qi" },
    ],
  },
];

const conditionLabels = {
  new: { label: "Neuf", color: "bg-chart-2 text-white" },
  excellent: { label: "Excellent", color: "bg-chart-3 text-white" },
  good: { label: "Bon", color: "bg-chart-4 text-white" },
  acceptable: { label: "Acceptable", color: "bg-muted text-muted-foreground" },
};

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

export default function ProductDetails() {
  const [, params] = useRoute("/product/:id");
  const [, setLocation] = useLocation();
  const { addToCart, toggleFavorite, isFavorite, cartItems } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  const productId = params?.id || "1";

  const { data: dbProducts, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: reviews = [] } = useQuery<(Review & { user: User })[]>({
    queryKey: ["/api/products", productId, "reviews"],
  });

  const { data: rating } = useQuery<{ averageRating: number; totalReviews: number }>({
    queryKey: ["/api/products", productId, "rating"],
  });

  const submitReviewMutation = useMutation({
    mutationFn: async (data: { rating: number; comment: string }) => {
      return await apiRequest("POST", `/api/products/${productId}/reviews`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products", productId, "reviews"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products", productId, "rating"] });
      setReviewRating(5);
      setReviewComment("");
      toast({
        title: "Avis publié",
        description: "Merci pour votre avis !",
      });
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Vous devez être connecté pour laisser un avis",
        variant: "destructive",
      });
    },
  });

  const dbProduct = dbProducts?.find((p) => p.id === productId);
  
  const product = dbProduct
    ? {
        id: dbProduct.id,
        name: dbProduct.name,
        brand: dbProduct.brand,
        price: parseFloat(dbProduct.price),
        originalPrice: parseFloat(dbProduct.price) * 1.3,
        condition: mapCondition(dbProduct.condition),
        rating: rating?.averageRating || 0,
        reviewCount: rating?.totalReviews || 0,
        image: dbProduct.imageUrl || smartphoneImg,
        images: (() => {
          const allImages = [dbProduct.imageUrl || smartphoneImg];
          if (dbProduct.additionalImages) {
            const additionalUrls = dbProduct.additionalImages
              .split(',')
              .map(url => url.trim())
              .filter(url => url.length > 0);
            allImages.push(...additionalUrls);
          }
          return allImages;
        })(),
        inStock: dbProduct.stock > 0,
        stock: dbProduct.stock,
        description: dbProduct.description,
        specs: [
          { label: "Catégorie", value: dbProduct.category },
          { label: "Marque", value: dbProduct.brand },
          { label: "Condition", value: dbProduct.condition },
          { label: "Stock disponible", value: dbProduct.stock.toString() },
        ],
      }
    : fallbackProducts.find((p) => p.id === productId) || fallbackProducts[0];

  const isProductFavorite = isFavorite(product.id);
  const productImages = product.images || [product.image];

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    const maxStock = product.stock || 0;
    const currentCartItem = cartItems.find(item => item.id === product.id);
    const currentCartQuantity = currentCartItem?.quantity || 0;
    const totalQuantity = currentCartQuantity + quantity;
    
    if (totalQuantity > maxStock) {
      const availableToAdd = maxStock - currentCartQuantity;
      toast({
        title: "Stock insuffisant",
        description: availableToAdd > 0 
          ? `Vous avez déjà ${currentCartQuantity} en panier. Seulement ${availableToAdd} de plus disponible${availableToAdd > 1 ? 's' : ''}`
          : `Stock maximum atteint (${maxStock} unité${maxStock > 1 ? 's' : ''})`,
        variant: "destructive",
      });
      if (availableToAdd > 0) {
        setQuantity(availableToAdd);
      }
      return;
    }

    addToCart({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.image,
    }, quantity);
    toast({
      title: "Ajouté au panier",
      description: `${quantity} × ${product.name} ajouté${quantity > 1 ? "s" : ""} à votre panier`,
    });
  };

  const handleToggleFavorite = () => {
    const wasFavorite = isProductFavorite;
    toggleFavorite(product.id);
    toast({
      title: wasFavorite ? "Retiré des favoris" : "Ajouté aux favoris",
      description: wasFavorite
        ? `${product.name} a été retiré de vos favoris`
        : `${product.name} a été ajouté à vos favoris`,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Chargement du produit...</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative aspect-square rounded-lg overflow-hidden bg-muted order-1 lg:order-2">
                <img
                  src={productImages[selectedImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  data-testid="img-product"
                />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <Badge
                    className={cn("text-xs font-medium", conditionLabels[product.condition].color)}
                  >
                    {conditionLabels[product.condition].label}
                  </Badge>
                  {discount > 0 && (
                    <Badge variant="destructive" className="text-xs font-bold">
                      -{discount}%
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex lg:flex-col gap-3 order-2 lg:order-1 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={cn(
                      "w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-muted hover-elevate active-elevate-2 transition-all border-2",
                      selectedImageIndex === index
                        ? "border-primary"
                        : "border-transparent"
                    )}
                    data-testid={`button-thumbnail-${index}`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} vue ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-sm text-muted-foreground mb-2">{product.brand}</div>
                <h1 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-product-name">
                  {product.name}
                </h1>

                <div className="flex items-center gap-3 mb-6">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "h-5 w-5",
                          i < Math.floor(product.rating)
                            ? "text-chart-4 fill-chart-4"
                            : "text-muted stroke-muted"
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.rating} ({product.reviewCount} avis)
                  </span>
                </div>

                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-4xl font-bold text-primary" data-testid="text-price">
                    {product.price}€
                  </span>
                  {product.originalPrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      {product.originalPrice}€
                    </span>
                  )}
                </div>

                <p className="text-muted-foreground mb-6">{product.description}</p>
              </div>

              <Separator />

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <div className="flex items-center justify-center border rounded-md">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    data-testid="button-decrease-quantity"
                  >
                    -
                  </Button>
                  <span className="px-4 py-2 min-w-[3rem] text-center" data-testid="text-quantity">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      const maxStock = product.stock || 999;
                      if (quantity < maxStock) {
                        setQuantity(quantity + 1);
                      } else {
                        toast({
                          title: "Stock limité",
                          description: `Seulement ${maxStock} unité${maxStock > 1 ? 's' : ''} disponible${maxStock > 1 ? 's' : ''} en stock`,
                          variant: "destructive",
                        });
                      }
                    }}
                    data-testid="button-increase-quantity"
                  >
                    +
                  </Button>
                </div>

                <Button
                  className="flex-1 gap-2"
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  data-testid="button-add-to-cart"
                >
                  <ShoppingCart className="h-5 w-5" />
                  Ajouter au panier
                </Button>

                <Button
                  size="lg"
                  variant={isProductFavorite ? "default" : "outline"}
                  onClick={handleToggleFavorite}
                  data-testid="button-toggle-favorite"
                  className="sm:w-auto"
                >
                  <Heart className={cn("h-5 w-5", isProductFavorite && "fill-current")} />
                </Button>
              </div>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-primary" />
                    <div>
                      <div className="font-semibold">Garantie 12 mois</div>
                      <div className="text-sm text-muted-foreground">
                        Testé et certifié par nos experts
                      </div>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center gap-3">
                    <Truck className="h-5 w-5 text-primary" />
                    <div>
                      <div className="font-semibold">Livraison gratuite</div>
                      <div className="text-sm text-muted-foreground">Sous 2-3 jours ouvrés</div>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center gap-3">
                    <RotateCcw className="h-5 w-5 text-primary" />
                    <div>
                      <div className="font-semibold">Retour sous 14 jours</div>
                      <div className="text-sm text-muted-foreground">
                        Satisfait ou remboursé
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <Tabs defaultValue="specs" className="mb-12">
            <TabsList className="grid w-full grid-cols-3 max-w-2xl">
              <TabsTrigger value="specs" data-testid="tab-specs">
                Caractéristiques
              </TabsTrigger>
              <TabsTrigger value="description" data-testid="tab-description">
                Description
              </TabsTrigger>
              <TabsTrigger value="reviews" data-testid="tab-reviews">
                Avis ({rating?.totalReviews || 0})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="specs" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {product.specs.map((spec, index) => (
                      <div key={index} className="flex justify-between items-center py-3 border-b">
                        <span className="text-muted-foreground">{spec.label}</span>
                        <span className="font-semibold">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="description" className="mt-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">
                    À propos de ce produit reconditionné
                  </h3>
                  <div className="space-y-4 text-muted-foreground">
                    <p>{product.description}</p>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary mt-0.5" />
                        <span>Testé et certifié par nos techniciens experts</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary mt-0.5" />
                        <span>Garantie complète de 12 mois</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary mt-0.5" />
                        <span>Emballage sécurisé et respectueux de l'environnement</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary mt-0.5" />
                        <span>Support technique disponible 7j/7</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6 space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">
                    Avis clients ({rating?.totalReviews || 0})
                  </h3>
                  
                  {rating && rating.totalReviews > 0 && (
                    <div className="flex items-center gap-4 mb-6 pb-6 border-b">
                      <div className="flex flex-col items-center">
                        <div className="text-4xl font-bold">{rating.averageRating.toFixed(1)}</div>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={cn(
                                "h-4 w-4",
                                star <= Math.round(rating.averageRating)
                                  ? "fill-primary text-primary"
                                  : "text-muted-foreground"
                              )}
                            />
                          ))}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {rating.totalReviews} avis
                        </div>
                      </div>
                    </div>
                  )}

                  {user ? (
                    <div className="mb-6 pb-6 border-b">
                      <h4 className="font-semibold mb-4">Laisser un avis</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium mb-2 block">Note</label>
                          <div className="flex items-center gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setReviewRating(star)}
                                className="hover-elevate active-elevate-2 p-1 rounded"
                                data-testid={`button-rating-${star}`}
                              >
                                <Star
                                  className={cn(
                                    "h-6 w-6 cursor-pointer transition-colors",
                                    star <= reviewRating
                                      ? "fill-primary text-primary"
                                      : "text-muted-foreground"
                                  )}
                                />
                              </button>
                            ))}
                            <span className="text-sm text-muted-foreground ml-2">
                              {reviewRating}/5
                            </span>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium mb-2 block">Commentaire</label>
                          <Textarea
                            placeholder="Partagez votre expérience avec ce produit..."
                            value={reviewComment}
                            onChange={(e) => setReviewComment(e.target.value)}
                            rows={4}
                            data-testid="textarea-review-comment"
                          />
                          <p className={cn(
                            "text-sm mt-1",
                            reviewComment.length < 10 ? "text-destructive" : "text-muted-foreground"
                          )}>
                            {reviewComment.length}/10 caractères minimum
                          </p>
                        </div>
                        <Button
                          onClick={() => submitReviewMutation.mutate({ rating: reviewRating, comment: reviewComment })}
                          disabled={reviewComment.length < 10 || submitReviewMutation.isPending}
                          data-testid="button-submit-review"
                        >
                          {submitReviewMutation.isPending ? "Publication..." : "Publier l'avis"}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="mb-6 pb-6 border-b">
                      <Card className="bg-muted/50">
                        <CardContent className="p-4">
                          <p className="text-sm text-muted-foreground mb-3">
                            Connectez-vous pour laisser un avis
                          </p>
                          <Button
                            variant="outline"
                            onClick={() => setLocation("/login")}
                            data-testid="button-login-to-review"
                          >
                            Se connecter
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  <div className="space-y-4">
                    {reviews.length === 0 ? (
                      <p className="text-muted-foreground text-center py-8">
                        Aucun avis pour le moment. Soyez le premier à donner votre avis !
                      </p>
                    ) : (
                      reviews.map((review) => (
                        <div key={review.id} className="border-b pb-4 last:border-b-0" data-testid={`review-${review.id}`}>
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <div className="font-semibold">
                                {review.user.firstName} {review.user.lastName}
                              </div>
                              <div className="flex items-center gap-1 mt-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star
                                    key={star}
                                    className={cn(
                                      "h-4 w-4",
                                      star <= review.rating
                                        ? "fill-primary text-primary"
                                        : "text-muted-foreground"
                                    )}
                                  />
                                ))}
                              </div>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {format(new Date(review.createdAt), "d MMMM yyyy", { locale: fr })}
                            </div>
                          </div>
                          <p className="text-muted-foreground">{review.comment}</p>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}
