import type { Metadata } from 'next';
import { ServicePage, ServiceSection, ServiceFacts } from '@/components/layout/ServicePage';
import { FREE_SHIPPING_THRESHOLD, DEFAULT_DELIVERY } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Verzending',
  description: `Gratis verzending vanaf €${FREE_SHIPPING_THRESHOLD}. Levertijd ${DEFAULT_DELIVERY}.`,
};

export default function VerzendingPage() {
  return (
    <ServicePage
      eyebrow="Service"
      title="Verzending"
      intro="Je kraan wordt zorgvuldig verpakt en snel verstuurd, zodat je er snel mee aan de slag kunt."
    >
      <ServiceFacts
        facts={[
          { value: `€${FREE_SHIPPING_THRESHOLD}`, label: 'Gratis verzending vanaf' },
          { value: DEFAULT_DELIVERY, label: 'Verwachte levertijd' },
          { value: 'NL', label: 'Levering in Nederland' },
        ]}
      />
      <ServiceSection title="Verzendkosten">
        <p>
          Bestellingen vanaf €{FREE_SHIPPING_THRESHOLD} verzenden we gratis. Daaronder zie je de verzendkosten
          in de winkelwagen, voordat je afrekent.
        </p>
      </ServiceSection>
      <ServiceSection title="Levertijd">
        <p>
          Je ontvangt je bestelling doorgaans binnen {DEFAULT_DELIVERY}. Zodra je pakket onderweg is, krijg je
          een bevestiging per e-mail.
        </p>
      </ServiceSection>
      <ServiceSection title="Ontvangst controleren">
        <p>
          Controleer je pakket direct na ontvangst op zichtbare beschadigingen. Zie je iets, maak dan een
          foto en neem contact met ons op, dan lossen we het op.
        </p>
      </ServiceSection>
    </ServicePage>
  );
}
