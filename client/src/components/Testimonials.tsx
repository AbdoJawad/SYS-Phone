import ReviewCard from "./ReviewCard";

export default function Testimonials() {
  const testimonials = [
    {
      author: "Karim Alami",
      rating: 5,
      date: "Il y a 2 jours",
      comment: "Excellent service ! Mon iPhone a été réparé en moins d'une heure. L'équipe est très professionnelle et les prix sont compétitifs.",
      productName: "iPhone 14 Pro - Réparation écran",
    },
    {
      author: "Sara Bennis",
      rating: 5,
      date: "Il y a 5 jours",
      comment: "J'ai acheté un MacBook reconditionné, il est comme neuf ! Livraison rapide et emballage soigné. Je recommande à 100%.",
      productName: "MacBook Pro M3 - Excellent état",
    },
    {
      author: "Mohammed Tazi",
      rating: 5,
      date: "Il y a 1 semaine",
      comment: "Super expérience. Le diagnostic était gratuit et transparent. Prix honnête pour la réparation de ma PS5. Merci !",
      productName: "PlayStation 5 - Réparation",
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ils nous font confiance
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Plus de 5000 clients satisfaits partagent leur expérience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <ReviewCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
