import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SERIES } from '@/lib/constants';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

const SERIE_IMAGES: Record<string, string> = {
  MONZA: '/images/monza-spotlight.jpg',
  TIVOLI: '/images/tivoli-collectie.jpg',
};

export const metadata: Metadata = {
  title: 'Collecties',
  description: 'Ontdek de MONZA en TIVOLI collecties van Elke Kranen.',
};

export default function CollectiesPage() {
  return (
    <div className="py-14">
      <Container>
        <div className="mb-12">
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#C9A96E]">Design</p>
          <h1 className="text-3xl font-bold lg:text-4xl">Collecties</h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {SERIES.map((serie) => (
            <Link
              key={serie}
              href={`/collecties/${serie.toLowerCase()}`}
              className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl bg-[#1A1A1A] p-8 sm:p-10"
            >
              <Image
                src={SERIE_IMAGES[serie]}
                alt={`Serie ${serie}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="relative">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C9A96E]">Serie</p>
                <h2 className="text-3xl font-bold text-white">{serie}</h2>
                <p className="mt-2 max-w-xs text-sm text-white/70">
                  {serie === 'MONZA'
                    ? 'Tijdloos en strak — voor de moderne badkamer.'
                    : 'Elegant en verfijnd — voor wie het verschil wil maken.'}
                </p>
                <span className="mt-4 flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors group-hover:text-[#C9A96E]">
                  Bekijk collectie <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
