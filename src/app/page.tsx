import { getAllProducts, loadProducts } from '@/lib/shopify';
import { Hero } from '@/components/home/Hero';
import { TypeTiles } from '@/components/home/TypeTiles';
import { FinishTiles } from '@/components/home/FinishTiles';
import { SerieSpotlight } from '@/components/home/SerieSpotlight';
import { InbouwFeature } from '@/components/home/InbouwFeature';
import { TrustBlock } from '@/components/home/TrustBlock';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { products } = await loadProducts(getAllProducts);

  return (
    <>
      <Hero />
      <TypeTiles />
      <SerieSpotlight products={products} serie="MONZA" />
      <InbouwFeature />
      <FinishTiles />
      <TrustBlock />
    </>
  );
}
