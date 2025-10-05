import FilterSidebar from '../FilterSidebar';

export default function FilterSidebarExample() {
  const brands = [
    { id: 'apple', label: 'Apple', count: 89 },
    { id: 'samsung', label: 'Samsung', count: 76 },
    { id: 'huawei', label: 'Huawei', count: 45 },
    { id: 'xiaomi', label: 'Xiaomi', count: 34 },
    { id: 'oppo', label: 'Oppo', count: 28 },
    { id: 'sony', label: 'Sony', count: 21 },
    { id: 'oneplus', label: 'OnePlus', count: 18 },
    { id: 'nokia', label: 'Nokia', count: 12 },
  ];

  const conditions = [
    { id: 'new', label: 'Neuf', count: 45 },
    { id: 'excellent', label: 'Excellent état', count: 123 },
    { id: 'good', label: 'Bon état', count: 89 },
    { id: 'acceptable', label: 'État acceptable', count: 56 },
  ];

  return (
    <div className="p-4 max-w-sm">
      <FilterSidebar
        brands={brands}
        conditions={conditions}
        priceRange={[0, 20000]}
      />
    </div>
  );
}
