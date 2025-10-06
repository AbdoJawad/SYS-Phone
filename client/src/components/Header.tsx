import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingCart, Search, Menu, X, Phone, MapPin, Heart, User, LogOut, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import ThemeToggle from "./ThemeToggle";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { cartItems, favoriteIds } = useCart();
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [location, setLocation] = useLocation();
  
  const cartItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = favoriteIds.size;

  const categories = [
    { name: "Smartphones", href: "/smartphones" },
    { name: "Ordinateurs", href: "/ordinateurs" },
    { name: "Consoles", href: "/consoles" },
    { name: "Accessoires", href: "/accessoires" },
    { name: "Pièces détachées", href: "/pieces-detachees" },
    { name: "Réparation", href: "/reparation" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="bg-primary text-primary-foreground py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>+33 07 50 05 21 19</span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>Nice, France</span>
            </div>
          </div>
          <div className="text-xs">
            Livraison gratuite dès 50€
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-3 py-2 -ml-3" data-testid="link-home">
            <div className="text-2xl font-bold text-primary">SYS-PHONE</div>
          </Link>

          <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Rechercher un produit, une marque..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 w-full"
                data-testid="input-search"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Button
                asChild
                size="icon"
                variant="ghost"
                className="hover-elevate active-elevate-2 hidden md:flex"
                data-testid="button-wishlist"
              >
                <Link href="/favorites">
                  <Heart className="h-5 w-5" />
                </Link>
              </Button>
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 text-xs font-bold text-primary pointer-events-none">
                  {wishlistCount}
                </span>
              )}
            </div>

            {user ? (
              <Button
                asChild
                size="icon"
                variant="ghost"
                className="hover-elevate active-elevate-2 hidden md:flex"
                data-testid="button-account"
              >
                <Link href="/profile">
                  <User className="h-5 w-5" />
                </Link>
              </Button>
            ) : (
              <Button
                asChild
                size="icon"
                variant="ghost"
                className="hover-elevate active-elevate-2 hidden md:flex"
                data-testid="button-login"
              >
                <Link href="/login">
                  <LogIn className="h-5 w-5" />
                </Link>
              </Button>
            )}

            <ThemeToggle />

            <div className="relative">
              <Button
                asChild
                size="icon"
                variant="ghost"
                className="hover-elevate active-elevate-2"
                data-testid="button-cart"
              >
                <Link href="/cart">
                  <ShoppingCart className="h-5 w-5" />
                </Link>
              </Button>
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 text-xs font-bold text-primary pointer-events-none">
                  {cartItemsCount}
                </span>
              )}
            </div>

            <Button
              size="icon"
              variant="ghost"
              className="lg:hidden hover-elevate active-elevate-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-1 mt-4 border-t pt-4">
          {categories.map((category) => {
            const isActive = location === category.href;
            return (
              <Link 
                key={category.name} 
                href={category.href} 
                className={cn(
                  "px-4 py-2 rounded-md hover-elevate active-elevate-2 text-sm font-medium transition-all",
                  isActive && "bg-primary/10 text-primary backdrop-blur-sm"
                )} 
                data-testid={`link-category-${category.name.toLowerCase()}`}
              >
                {category.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t bg-background">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Rechercher..."
                className="pl-10 pr-4 w-full"
                data-testid="input-search-mobile"
              />
            </div>
            
            <nav className="flex flex-col gap-2">
              {categories.map((category) => {
                const isActive = location === category.href;
                return (
                  <Link 
                    key={category.name} 
                    href={category.href} 
                    className={cn(
                      "block px-4 py-3 rounded-md hover-elevate active-elevate-2 text-sm font-medium transition-all",
                      isActive && "bg-primary/10 text-primary backdrop-blur-sm"
                    )} 
                    data-testid={`link-mobile-${category.name.toLowerCase()}`}
                  >
                    {category.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
