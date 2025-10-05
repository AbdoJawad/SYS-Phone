import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface ReviewCardProps {
  author: string;
  rating: number;
  date: string;
  comment: string;
  productName: string;
  verified?: boolean;
}

export default function ReviewCard({
  author,
  rating,
  date,
  comment,
  productName,
  verified = true,
}: ReviewCardProps) {
  const initials = author
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <Card className="hover-elevate transition-all duration-200" data-testid="card-review">
      <CardContent className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <Avatar>
            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <div className="font-semibold" data-testid="text-author">{author}</div>
              {verified && (
                <Badge variant="secondary" className="text-xs">
                  Achat vérifié
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "h-4 w-4",
                      i < rating ? "text-chart-4 fill-chart-4" : "text-muted stroke-muted"
                    )}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">{date}</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="text-sm font-medium text-muted-foreground">
            {productName}
          </div>
          <p className="text-sm leading-relaxed" data-testid="text-comment">
            {comment}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
