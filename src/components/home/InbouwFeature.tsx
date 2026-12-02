import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function InbouwFeature() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto grid max-w-screen-xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F6F5F3]">
          <Image
            src="/images/collectie-inbouw.jpg"
            alt="Inbouw kraan in een strakke wand"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#C9A96E]">Inbouw</p>
          <h2 className="text-2xl font-bold lg:text-3xl">Alleen de afwerking blijft zichtbaar</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5A5A5A]">
            Bij inbouw verdwijnt het mechanisme in de wand. Wat overblijft is een rustige, strakke badkamer.
            Twijfel je tussen opbouw en inbouw? Onze keuzehulp helpt je op weg.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
            <Link href="/keuzehulp" className="inline-flex items-center gap-1 hover:text-[#C9A96E] transition-colors">
              Naar de keuzehulp <ArrowRight size={14} />
            </Link>
            <Link href="/kranen" className="inline-flex items-center gap-1 text-[#5A5A5A] hover:text-[#C9A96E] transition-colors">
              Alle kranen <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
