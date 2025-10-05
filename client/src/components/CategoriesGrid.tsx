import CategoryCard from "./CategoryCard";
import { Smartphone, Laptop, Gamepad2, Headphones } from "lucide-react";
import smartphoneImg from "@assets/generated_images/Smartphone_product_photo_823b41b7.png";
import laptopImg from "@assets/generated_images/Laptop_product_photo_c0e644ad.png";
import controllerImg from "@assets/generated_images/Gaming_controller_product_967eb49c.png";
import earbudsImg from "@assets/generated_images/Wireless_earbuds_product_7c95184d.png";

export default function CategoriesGrid() {
  const categories = [
    {
      name: "Smartphones",
      description: "iPhone, Samsung, Huawei et plus. Reconditionnés comme neufs.",
      icon: Smartphone,
      productCount: 245,
      image: smartphoneImg,
      href: "/smartphones",
    },
    {
      name: "Ordinateurs",
      description: "MacBook, Dell, HP. Performances garanties.",
      icon: Laptop,
      productCount: 156,
      image: laptopImg,
      href: "/ordinateurs",
    },
    {
      name: "Consoles",
      description: "PlayStation, Xbox, Nintendo. Gaming sans compromis.",
      icon: Gamepad2,
      productCount: 89,
      image: controllerImg,
      href: "/consoles",
    },
    {
      name: "Accessoires",
      description: "Écouteurs, chargeurs, coques et plus encore.",
      icon: Headphones,
      productCount: 432,
      image: earbudsImg,
      href: "/accessoires",
    },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Nos catégories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez notre large sélection d'appareils reconditionnés
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.name} {...category} />
          ))}
        </div>
      </div>
    </section>
  );
}
