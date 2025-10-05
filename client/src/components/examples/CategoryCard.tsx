import CategoryCard from '../CategoryCard';
import { Smartphone } from 'lucide-react';
import smartphoneImg from '@assets/generated_images/Smartphone_product_photo_823b41b7.png';

export default function CategoryCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <CategoryCard
        name="Smartphones"
        description="iPhone, Samsung, Huawei et plus. Reconditionnés comme neufs."
        icon={Smartphone}
        productCount={245}
        image={smartphoneImg}
        href="/smartphones"
      />
    </div>
  );
}
