import type { BrandDesignLanguage } from "@/data/brands";

type BrandSelectorProps = {
  brands: BrandDesignLanguage[];
  selectedBrandName: string | null;
  onChange: (brandName: string) => void;
};

export function BrandSelector({ brands, selectedBrandName, onChange }: BrandSelectorProps) {
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="品牌设计语言库">
      {brands.map((brand) => {
        const isActive = brand.brand_name === selectedBrandName;
        return (
          <button
            key={brand.brand_name}
            type="button"
            onClick={() => onChange(brand.brand_name)}
            className={`h-8 rounded-full px-3 text-sm transition ${
              isActive
                ? "bg-neutral-950 text-white shadow-sm"
                : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
            }`}
          >
            {brand.brand_name}
          </button>
        );
      })}
    </div>
  );
}
