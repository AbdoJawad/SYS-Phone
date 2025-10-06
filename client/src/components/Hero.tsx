import { useEffect, useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Zap, Package } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import heroImage from "@assets/generated_images/Hero_banner_tech_devices_db97c6b3.png";
import type { HeroSlide } from "@shared/schema";

const defaultSlides = [
  {
    id: "1",
    title: "Réparation & Vente d'Appareils Électroniques",
    description: "Smartphones, ordinateurs et consoles reconditionnés de qualité. Réparation professionnelle avec garantie.",
    imageUrl1: heroImage,
    imageUrl2: null,
    imageUrl3: null,
    imageUrl4: null,
    badge: "Basé à Nice, France",
    order: 1,
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: "2",
    title: "Smartphones Reconditionnés Premium",
    description: "Découvrez notre sélection de smartphones reconditionnés testés et certifiés. Qualité garantie, prix imbattables.",
    imageUrl1: heroImage,
    imageUrl2: null,
    imageUrl3: null,
    imageUrl4: null,
    badge: "Garantie 12 mois",
    order: 2,
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: "3",
    title: "Ordinateurs & Consoles de Qualité",
    description: "MacBooks, PC portables et consoles de jeu reconditionnés. Performance et fiabilité assurées par nos experts.",
    imageUrl1: heroImage,
    imageUrl2: null,
    imageUrl3: null,
    imageUrl4: null,
    badge: "Livraison gratuite",
    order: 3,
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: "4",
    title: "Accessoires & Pièces Détachées",
    description: "Large choix d'accessoires et pièces détachées d'origine pour tous vos appareils. Qualité professionnelle garantie.",
    imageUrl1: heroImage,
    imageUrl2: null,
    imageUrl3: null,
    imageUrl4: null,
    badge: "Pièces d'origine",
    order: 4,
    isActive: true,
    createdAt: new Date(),
  },
];

export default function Hero() {
  const [api, setApi] = useState<any>();
  const autoplay = useRef(
    Autoplay({
      delay: 5000,
      stopOnInteraction: false,
    })
  );

  const { data: slides } = useQuery<HeroSlide[]>({
    queryKey: ["/api/hero-slides"],
  });

  const displaySlides = slides && slides.length > 0 ? slides : defaultSlides;

  useEffect(() => {
    if (!api) {
      return;
    }

    api.plugins().autoplay?.play();
  }, [api]);

  return (
    <section className="relative overflow-hidden bg-background">
      <Carousel
        setApi={setApi}
        opts={{
          loop: true,
        }}
        plugins={[autoplay.current]}
        className="w-full"
      >
        <CarouselContent>
          {displaySlides.map((slide) => (
            <CarouselItem key={slide.id}>
              <div className="relative overflow-hidden">
                <div className="absolute inset-0">
                  <img
                    src={slide.imageUrl1}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/40 dark:from-background/98 dark:via-background/90 dark:to-background/60" />
                </div>

                <div className="relative container mx-auto px-4 py-20 md:py-32">
                  <div className="max-w-2xl">
                    <div className="inline-block mb-4">
                      <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {slide.badge}
                      </span>
                    </div>
                    
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                      {slide.title}
                    </h1>
                    
                    <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl">
                      {slide.description}
                    </p>

                    <div className="flex flex-wrap gap-4 mb-12">
                      <Button size="lg" className="gap-2" data-testid="button-shop-now">
                        Découvrir nos produits
                        <ArrowRight className="h-5 w-5" />
                      </Button>
                      <Button size="lg" variant="outline" className="gap-2 bg-background/80 backdrop-blur" data-testid="button-repair">
                        Réserver une réparation
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Shield className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold text-sm">Garantie 12 mois</div>
                          <div className="text-xs text-muted-foreground">Sur tous nos produits</div>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Zap className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold text-sm">Réparation rapide</div>
                          <div className="text-xs text-muted-foreground">En 24h pour la plupart</div>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Package className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold text-sm">Livraison gratuite</div>
                          <div className="text-xs text-muted-foreground">Dès 50€ d'achat</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4" />
        <CarouselNext className="right-4" />
      </Carousel>
    </section>
  );
}
