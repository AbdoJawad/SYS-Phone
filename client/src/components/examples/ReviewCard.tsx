import ReviewCard from '../ReviewCard';

export default function ReviewCardExample() {
  return (
    <div className="p-4 max-w-2xl">
      <ReviewCard
        author="Karim Alami"
        rating={5}
        date="Il y a 2 jours"
        comment="Excellent service ! Mon iPhone a été réparé en moins d'une heure. L'équipe est très professionnelle et les prix sont compétitifs. Je recommande vivement."
        productName="iPhone 14 Pro - Réparation écran"
        verified={true}
      />
    </div>
  );
}
