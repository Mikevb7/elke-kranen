import type { Product } from '@/lib/shopify/types';
import { ProductCard } from './ProductCard';
import { cn } from '@/lib/utils';

interface ProductGridProps {
  products: Product[];
  activeFinish?: string;
  className?: string;
  /** true als het ophalen bij Shopify mislukte (iets anders dan: geen resultaten) */
  failed?: boolean;
}

export function ProductGrid({ products, activeFinish, className, failed }: ProductGridProps) {
  if (failed) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E7E5E1] bg-[#F6F5F3] px-6 py-20 text-center">
        <p className="text-lg font-semibold text-[#1A1A1A]">We kunnen de producten nu niet laden</p>
        <p className="mt-2 max-w-md text-sm text-[#5A5A5A]">
          Er gaat iets mis bij het ophalen van het assortiment. Probeer het over een paar minuten opnieuw.
        </p>
        <a
          href=""
          className="mt-6 inline-flex h-11 items-center rounded-none bg-[#1A1A1A] px-6 text-sm font-medium text-white hover:bg-[#333]"
        >
          Opnieuw proberen
        </a>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-lg font-semibold text-[#1A1A1A]">Geen producten gevonden</p>
        <p className="mt-2 text-sm text-[#5A5A5A]">Pas je filters aan om meer resultaten te zien.</p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4',
        className
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} activeFinish={activeFinish} />
      ))}
    </div>
  );
}
