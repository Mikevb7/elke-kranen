import type { Metadata } from 'next';
import Link from 'next/link';
import { ServicePage, ServiceSection } from '@/components/layout/ServicePage';

export const metadata: Metadata = {
  title: 'Over ons',
  description: 'Elke Kranen: premium designkranen voor de badkamer, van Produnet B.V.',
};

export default function OverOnsPage() {
  return (
    <ServicePage
      eyebrow="Elke Kranen"
      title="Over ons"
      intro="Elke Kranen levert designkranen voor de badkamer. We vallen op door uitstraling en kwaliteit, niet door de laagste prijs."
    >
      <ServiceSection title="Wat we doen">
        <p>
          Een kraan koop je niet vaak. Daarom maken we de keuze overzichtelijk: een compact assortiment in
          tijdloze afwerkingen, met heldere informatie over montage en afwerking.
        </p>
      </ServiceSection>
      <ServiceSection title="Onze kranen">
        <p>
          Onze series MONZA en TIVOLI zijn gemaakt van messing met PVD-coating, verkrijgbaar in chroom,
          matzwart, gunmetal zwart, geborsteld goud en rosé goud.{' '}
          <Link href="/collecties" className="font-medium text-[#1A1A1A] underline underline-offset-4 hover:text-[#C9A96E]">
            Bekijk de collecties
          </Link>
          .
        </p>
      </ServiceSection>
      <ServiceSection title="Wie zit erachter">
        <p>Elke Kranen is een webwinkel van Produnet B.V.</p>
      </ServiceSection>
    </ServicePage>
  );
}
