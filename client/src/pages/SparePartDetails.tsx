import { useParams, useLocation } from "wouter";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Heart, ShoppingCart, ArrowLeft, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/context/AuthContext";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { cn } from "@/lib/utils";

interface Review {
  id: string;
  sparePartId: string;
  itemType: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: string;
  user: {
    id: string;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
  };
}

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
  const { user } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  const { data: partDB, isLoading } = useQuery<SparePartDB>({
    queryKey: ["/api/spare-parts", id],
    enabled: !!id,
  });

  const { data: reviews = [] } = useQuery<Review[]>({
    queryKey: ["/api/spare-parts", id, "reviews"],
    enabled: !!id,
  });

  const { data: rating } = useQuery<{ averageRating: number; totalReviews: number }>({
    queryKey: ["/api/spare-parts", id, "rating"],
    enabled: !!id,
  });

  const submitReviewMutation = useMutation({
    mutationFn: async (data: { rating: number; comment: string }) => {
      return await apiRequest("POST", `/api/spare-parts/${id}/reviews`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/spare-parts", id, "reviews"] });
      queryClient.invalidateQueries({ queryKey: ["/api/spare-parts", id, "rating"] });
      setReviewRating(5);
      setReviewComment("");
      toast({
        title: "Avis publié",
        description: "Votre avis a été publié avec succès",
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

                {rating && rating.totalReviews > 0 && (
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "h-5 w-5",
                            i < Math.floor(rating.averageRating)
                              ? "text-chart-4 fill-chart-4"
                              : "text-muted stroke-muted"
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {rating.averageRating.toFixed(1)} ({rating.totalReviews} avis)
                    </span>
                  </div>
                )}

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

          <Separator className="my-8" />

          <div className="mt-8">
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="grid w-full grid-cols-2 max-w-md">
                <TabsTrigger value="description" data-testid="tab-description">
                  Description
                </TabsTrigger>
                <TabsTrigger value="reviews" data-testid="tab-reviews">
                  Avis ({rating?.totalReviews || 0})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="mt-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Description</h3>
                    <p className="text-muted-foreground">{partDB.description}</p>
                    <div className="mt-6">
                      <h4 className="font-semibold mb-3">Compatibilité</h4>
                      <div className="flex flex-wrap gap-2">
                        {compatibility.map((device, index) => (
                          <Badge key={index} variant="secondary">
                            {device}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="mt-6">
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
                              placeholder="Partagez votre expérience avec cette pièce détachée..."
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
        </div>
      </main>
      <Footer />
    </div>
  );
}
