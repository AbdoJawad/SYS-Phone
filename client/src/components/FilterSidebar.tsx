import { useState } from "react";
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
  brands?: FilterOption[];
  conditions?: FilterOption[];
  priceRange?: [number, number];
  onFiltersChange?: (filters: any) => void;
}

export default function FilterSidebar({
  brands = [],
  conditions = [],
  priceRange = [0, 20000],
}: FilterSidebarProps) {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [currentPriceRange, setCurrentPriceRange] = useState(priceRange);
  const [showAllBrands, setShowAllBrands] = useState(false);

  const displayedBrands = showAllBrands ? brands : brands.slice(0, 6);
  const activeFiltersCount = selectedBrands.length + selectedConditions.length;

  const handleBrandToggle = (brandId: string) => {
    setSelectedBrands(prev =>
      prev.includes(brandId) ? prev.filter(id => id !== brandId) : [...prev, brandId]
    );
  };

  const handleConditionToggle = (conditionId: string) => {
    setSelectedConditions(prev =>
      prev.includes(conditionId) ? prev.filter(id => id !== conditionId) : [...prev, conditionId]
    );
  };

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedConditions([]);
    setCurrentPriceRange(priceRange);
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

      <div className="space-y-4">
        <h3 className="font-semibold text-sm">Prix (DH)</h3>
        <div className="space-y-4 px-2">
          <Slider
            value={currentPriceRange}
            onValueChange={(value) => setCurrentPriceRange(value as [number, number])}
            min={priceRange[0]}
            max={priceRange[1]}
            step={100}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{currentPriceRange[0]} DH</span>
            <span className="text-muted-foreground">{currentPriceRange[1]} DH</span>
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
