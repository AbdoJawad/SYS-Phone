import { ArrowRight, LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export interface CategoryCardProps {
  name: string;
  description: string;
  icon: LucideIcon;
  productCount: number;
  image: string;
  href: string;
}

export default function CategoryCard({
  name,
  description,
  icon: Icon,
  productCount,
  image,
  href,
}: CategoryCardProps) {
  return (
    <Card className="group overflow-hidden hover-elevate transition-all duration-200" data-testid="card-category">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-primary/90 text-primary-foreground backdrop-blur">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold" data-testid="text-category-name">{name}</h3>
              <p className="text-sm text-muted-foreground">{productCount} produits</p>
            </div>
          </div>
        </div>
      </div>

      <CardContent className="p-4">
        <p className="text-sm text-muted-foreground mb-4">{description}</p>
        <Button variant="ghost" className="w-full gap-2 hover-elevate active-elevate-2" data-testid="button-view-category">
          Voir la catégorie
          <ArrowRight className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
