import ProductCard from '../ProductCard';
import smartphoneImg from '@assets/generated_images/Smartphone_product_photo_823b41b7.png';

export default function ProductCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <ProductCard
        id="1"
        name="iPhone 14 Pro Max 256GB Titanium"
        brand="Apple"
        price={8999}
        originalPrice={11999}
        condition="excellent"
        rating={4.5}
        reviewCount={127}
        image={smartphoneImg}
        inStock={true}
        onAddToCart={() => console.log('Add to cart clicked')}
        onToggleWishlist={() => console.log('Wishlist toggled')}
        onQuickView={() => console.log('Quick view clicked')}
      />
    </div>
  );
}
