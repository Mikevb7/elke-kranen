import type { Metadata } from 'next';
import { ServicePage, ServiceSection, ServiceFacts } from '@/components/layout/ServicePage';
import { WARRANTY_YEARS } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Garantie',
  description: `${WARRANTY_YEARS} jaar garantie op al onze kranen.`,
};

export default function GarantiePage() {
  return (
    <ServicePage
      eyebrow="Service"
      title="Garantie"
      intro={`Op al onze kranen geven we ${WARRANTY_YEARS} jaar garantie. Zo koop je met vertrouwen.`}
    >
      <ServiceFacts
        facts={[
          { value: `${WARRANTY_YEARS} jaar`, label: 'Garantie' },
          { value: 'Fabrieksfouten', label: 'Gedekt' },
          { value: 'Aankoopbewijs', label: 'Bewaar je bestelbevestiging' },
        ]}
      />
      <ServiceSection title="Wat valt eronder">
        <p>
          Materiaal- en fabricagefouten die binnen {WARRANTY_YEARS} jaar na aankoop optreden. Wij herstellen of
          vervangen het product.
        </p>
      </ServiceSection>
      <ServiceSection title="Wat valt er niet onder">
        <p>
          Schade door verkeerde montage, onjuist gebruik, kalkaanslag of het gebruik van agressieve
          schoonmaakmiddelen, en normale slijtage.
        </p>
      </ServiceSection>
      <ServiceSection title="Een garantieclaim indienen">
        <p>
          Neem contact met ons op met je ordernummer en een korte omschrijving en foto van het probleem. We
          komen zo snel mogelijk bij je terug.
        </p>
      </ServiceSection>
    </ServicePage>
  );
}
