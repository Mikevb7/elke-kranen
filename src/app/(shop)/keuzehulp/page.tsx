import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ServicePage, ServiceSection } from '@/components/layout/ServicePage';
import { PRODUCT_TYPES, FINISH_HEX } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Keuzehulp',
  description: 'Kies de juiste kraan: functie, montagewijze en afwerking op een rij.',
};

const linkCls = 'inline-flex items-center gap-1 font-medium text-[#1A1A1A] hover:text-[#C9A96E] transition-colors';

export default function KeuzehulpPage() {
  return (
    <ServicePage
      eyebrow="Advies"
      title="Keuzehulp"
      intro="In drie stappen naar de juiste kraan: wat wil je ermee, hoe wordt hij gemonteerd en welke afwerking past bij je badkamer."
    >
      <ServiceSection title="1. Kies de functie">
        <p>Voor welke plek in de badkamer zoek je een kraan?</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {PRODUCT_TYPES.map((t) => (
            <li key={t.slug}>
              <Link href={`/kranen/${t.slug}`} className={linkCls}>
                {t.label} <ArrowRight size={14} />
              </Link>
            </li>
          ))}
        </ul>
      </ServiceSection>

      <ServiceSection title="2. Opbouw of inbouw">
        <p>
          <strong className="text-[#1A1A1A]">Opbouw:</strong> de kraan zit zichtbaar op de wand of het
          meubel. Eenvoudiger te monteren en later te vervangen.
        </p>
        <p>
          <strong className="text-[#1A1A1A]">Inbouw:</strong> het mechanisme verdwijnt in de wand, zichtbaar
          blijft alleen de afwerking. Strakker, maar je plant het bij de bouw of renovatie van je badkamer.
        </p>
        <p>Je kunt in het assortiment filteren op montagewijze.</p>
      </ServiceSection>

      <ServiceSection title="3. Kies je afwerking">
        <p>Houd je andere badkamerelementen erbij, zoals radiator, spiegelframe en sanitair.</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {Object.keys(FINISH_HEX).map((finish) => (
            <li key={finish}>
              <Link href={`/kranen?afwerking=${encodeURIComponent(finish)}`} className={linkCls}>
                {finish} <ArrowRight size={14} />
              </Link>
            </li>
          ))}
        </ul>
      </ServiceSection>
    </ServicePage>
  );
}
