import { Heart, ShoppingCart, Eye } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface ProductCardProps {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  condition: "new" | "excellent" | "good" | "acceptable";
  rating: number;
  reviewCount: number;
  image: string;
  inStock: boolean;
  isFavorite?: boolean;
  onAddToCart?: () => void;
  onToggleWishlist?: () => void;
  onQuickView?: () => void;
}

const conditionLabels = {
  new: { label: "Neuf", color: "bg-chart-2 text-white" },
  excellent: { label: "Excellent", color: "bg-chart-3 text-white" },
  good: { label: "Bon", color: "bg-chart-4 text-white" },
  acceptable: { label: "Acceptable", color: "bg-muted text-muted-foreground" },
};

export default function ProductCard({
  id,
  name,
  brand,
  price,
  originalPrice,
  condition,
  rating,
  reviewCount,
  image,
  inStock,
  isFavorite = false,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}: ProductCardProps) {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return (
    <Card className="group overflow-hidden hover-elevate transition-all duration-200" data-testid="card-product">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Link href={`/product/${id}`}>
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 cursor-pointer"
          />
        </Link>
        
        <div className="absolute top-2 left-2 flex flex-col gap-2 pointer-events-none">
          <Badge className={cn("text-xs font-medium", conditionLabels[condition].color)}>
            {conditionLabels[condition].label}
          </Badge>
          {discount > 0 && (
            <Badge variant="destructive" className="text-xs font-bold">
              -{discount}%
            </Badge>
          )}
        </div>

        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-auto">
          <Button
            size="icon"
            variant="secondary"
            className={cn("h-8 w-8 hover-elevate active-elevate-2", isFavorite && "bg-primary text-primary-foreground")}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleWishlist?.();
            }}
            data-testid="button-wishlist"
          >
            <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="h-8 w-8 hover-elevate active-elevate-2"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView?.();
            }}
            data-testid="button-quick-view"
          >
            <Eye className="h-4 w-4" />
          </Button>
        </div>

        {!inStock && (
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center pointer-events-none">
            <Badge variant="secondary" className="text-sm">
              Rupture de stock
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-4">
        <div className="mb-2">
          <div className="text-xs text-muted-foreground mb-1">{brand}</div>
          <h3 className="font-semibold text-sm line-clamp-2 min-h-[2.5rem]" data-testid="text-product-name">
            {name}
          </h3>
        </div>

        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={cn(
                  "h-3 w-3",
                  i < Math.floor(rating) ? "text-chart-4 fill-chart-4" : "text-muted stroke-muted"
                )}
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
          <span className="text-xs text-muted-foreground">({reviewCount})</span>
        </div>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg font-bold" data-testid="text-price">
            {price.toLocaleString()}€
          </span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {originalPrice.toLocaleString()}€
            </span>
          )}
        </div>

        <Button
          className="w-full gap-2"
          disabled={!inStock}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onAddToCart?.();
          }}
          data-testid="button-add-to-cart"
        >
          <ShoppingCart className="h-4 w-4" />
          Ajouter au panier
        </Button>
      </CardContent>
    </Card>
  );
}
