import { Link } from "wouter";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  const footerLinks = {
    products: [
      { label: "Smartphones", href: "/smartphones" },
      { label: "Ordinateurs", href: "/ordinateurs" },
      { label: "Consoles", href: "/consoles" },
      { label: "Accessoires", href: "/accessoires" },
    ],
    services: [
      { label: "Réparation smartphone", href: "/reparation" },
      { label: "Réparation ordinateur", href: "/reparation-ordinateur" },
      { label: "Diagnostic gratuit", href: "/diagnostic" },
      { label: "Garantie étendue", href: "/garantie" },
    ],
    company: [
      { label: "À propos", href: "/about" },
      { label: "Nos magasins", href: "/stores" },
      { label: "Carrières", href: "/careers" },
      { label: "Blog", href: "/blog" },
    ],
    legal: [
      { label: "Conditions générales", href: "/terms" },
      { label: "Politique de confidentialité", href: "/privacy" },
      { label: "Livraison & retours", href: "/shipping" },
      { label: "Garantie", href: "/warranty" },
    ],
  };

  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold text-primary mb-4">SYS-PHONE</div>
            <p className="text-sm text-muted-foreground mb-6 max-w-sm">
              Leader en réparation et vente d'appareils électroniques reconditionnés au Maroc. Qualité garantie, service professionnel.
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span>+212 6 12 34 56 78</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span>contact@sys-phone.ma</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span>123 Bd Mohammed V, Casablanca</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button size="icon" variant="ghost" className="hover-elevate active-elevate-2" data-testid="button-facebook">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="hover-elevate active-elevate-2" data-testid="button-instagram">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="hover-elevate active-elevate-2" data-testid="button-youtube">
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Produits</h3>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid={`link-footer-${link.label.toLowerCase()}`}>
                      {link.label}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {link.label}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Entreprise</h3>
            <ul className="space-y-2 mb-6">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {link.label}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-semibold mb-4">Légal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <a className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {link.label}
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-3">Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Recevez nos offres exclusives et actualités
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Votre email"
                className="max-w-sm"
                data-testid="input-newsletter"
              />
              <Button data-testid="button-subscribe">S'inscrire</Button>
            </div>
          </div>

          <div className="flex items-end justify-start md:justify-end">
            <div className="text-sm text-muted-foreground">
              © 2025 SYS-PHONE. Tous droits réservés.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
