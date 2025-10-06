import { useState, useEffect } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

export interface FilterSidebarProps {
  categories?: FilterOption[];
  brands?: FilterOption[];
  conditions?: FilterOption[];
  priceRange?: [number, number];
  initialFilters?: {
    categories?: string[];
    brands?: string[];
    conditions?: string[];
    priceRange?: [number, number];
  };
  onFiltersChange?: (filters: {
    categories: string[];
    brands: string[];
    conditions: string[];
    priceRange: [number, number];
  }) => void;
}

export default function FilterSidebar({
  categories = [],
  brands = [],
  conditions = [],
  priceRange = [0, 20000],
  initialFilters,
  onFiltersChange,
}: FilterSidebarProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [currentPriceRange, setCurrentPriceRange] = useState(priceRange);
  const [showAllBrands, setShowAllBrands] = useState(false);

  useEffect(() => {
    if (initialFilters) {
      setSelectedCategories(initialFilters.categories || []);
      setSelectedBrands(initialFilters.brands || []);
      setSelectedConditions(initialFilters.conditions || []);
      if (initialFilters.priceRange) {
        setCurrentPriceRange(initialFilters.priceRange);
      }
    }
  }, [initialFilters?.categories?.join(','), initialFilters?.brands?.join(','), initialFilters?.conditions?.join(','), initialFilters?.priceRange?.[0], initialFilters?.priceRange?.[1]]);

  const displayedBrands = showAllBrands ? brands : brands.slice(0, 6);
  const activeFiltersCount = selectedCategories.length + selectedBrands.length + selectedConditions.length;

  const notifyFiltersChange = (categories: string[], brands: string[], conditions: string[], priceRange: [number, number]) => {
    onFiltersChange?.({
      categories,
      brands,
      conditions,
      priceRange,
    });
  };

  const handleCategoryToggle = (categoryId: string) => {
    const newCategories = selectedCategories.includes(categoryId)
      ? selectedCategories.filter(id => id !== categoryId)
      : [...selectedCategories, categoryId];
    setSelectedCategories(newCategories);
    notifyFiltersChange(newCategories, selectedBrands, selectedConditions, currentPriceRange);
  };

  const handleBrandToggle = (brandId: string) => {
    const newBrands = selectedBrands.includes(brandId)
      ? selectedBrands.filter(id => id !== brandId)
      : [...selectedBrands, brandId];
    setSelectedBrands(newBrands);
    notifyFiltersChange(selectedCategories, newBrands, selectedConditions, currentPriceRange);
  };

  const handleConditionToggle = (conditionId: string) => {
    const newConditions = selectedConditions.includes(conditionId)
      ? selectedConditions.filter(id => id !== conditionId)
      : [...selectedConditions, conditionId];
    setSelectedConditions(newConditions);
    notifyFiltersChange(selectedCategories, selectedBrands, newConditions, currentPriceRange);
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSelectedConditions([]);
    setCurrentPriceRange(priceRange);
    notifyFiltersChange([], [], [], priceRange);
  };

  return (
    <div className="space-y-6" data-testid="filter-sidebar">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5" />
          <h2 className="text-lg font-semibold">Filtres</h2>
          {activeFiltersCount > 0 && (
            <Badge variant="secondary" className="ml-1">
              {activeFiltersCount}
            </Badge>
          )}
        </div>
        {activeFiltersCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="h-8 text-xs hover-elevate active-elevate-2"
            data-testid="button-clear-filters"
          >
            Tout effacer
          </Button>
        )}
      </div>

      <Separator />

      {categories.length > 0 && (
        <>
          <div className="space-y-4">
            <h3 className="font-semibold text-sm">Catégories</h3>
            <div className="space-y-3">
              {categories.map((category) => (
                <div key={category.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`category-${category.id}`}
                    checked={selectedCategories.includes(category.id)}
                    onCheckedChange={() => handleCategoryToggle(category.id)}
                    data-testid={`checkbox-category-${category.id}`}
                  />
                  <Label
                    htmlFor={`category-${category.id}`}
                    className="text-sm font-normal cursor-pointer flex items-center justify-between flex-1"
                  >
                    <span>{category.label}</span>
                    {category.count && (
                      <span className="text-xs text-muted-foreground">({category.count})</span>
                    )}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          <Separator />
        </>
      )}

      <div className="space-y-4">
        <h3 className="font-semibold text-sm">Prix (€)</h3>
        <div className="space-y-4 px-2">
          <Slider
            value={currentPriceRange}
            onValueChange={(value) => {
              const newRange = value as [number, number];
              setCurrentPriceRange(newRange);
              notifyFiltersChange(selectedCategories, selectedBrands, selectedConditions, newRange);
            }}
            min={priceRange[0]}
            max={priceRange[1]}
            step={10}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{currentPriceRange[0]}€</span>
            <span className="text-muted-foreground">{currentPriceRange[1]}€</span>
          </div>
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h3 className="font-semibold text-sm">État</h3>
        <div className="space-y-3">
          {conditions.map((condition) => (
            <div key={condition.id} className="flex items-center space-x-2">
              <Checkbox
                id={`condition-${condition.id}`}
                checked={selectedConditions.includes(condition.id)}
                onCheckedChange={() => handleConditionToggle(condition.id)}
                data-testid={`checkbox-condition-${condition.id}`}
              />
              <Label
                htmlFor={`condition-${condition.id}`}
                className="text-sm font-normal cursor-pointer flex items-center justify-between flex-1"
              >
                <span>{condition.label}</span>
                {condition.count && (
                  <span className="text-xs text-muted-foreground">({condition.count})</span>
                )}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h3 className="font-semibold text-sm">Marque</h3>
        <div className="space-y-3">
          {displayedBrands.map((brand) => (
            <div key={brand.id} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand.id}`}
                checked={selectedBrands.includes(brand.id)}
                onCheckedChange={() => handleBrandToggle(brand.id)}
                data-testid={`checkbox-brand-${brand.id}`}
              />
              <Label
                htmlFor={`brand-${brand.id}`}
                className="text-sm font-normal cursor-pointer flex items-center justify-between flex-1"
              >
                <span>{brand.label}</span>
                {brand.count && (
                  <span className="text-xs text-muted-foreground">({brand.count})</span>
                )}
              </Label>
            </div>
          ))}
        </div>
        {brands.length > 6 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAllBrands(!showAllBrands)}
            className="w-full text-xs hover-elevate active-elevate-2"
            data-testid="button-toggle-brands"
          >
            {showAllBrands ? "Voir moins" : `Voir ${brands.length - 6} de plus`}
          </Button>
        )}
      </div>
    </div>
  );
}
