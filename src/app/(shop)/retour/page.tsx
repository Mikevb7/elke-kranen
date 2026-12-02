import type { Metadata } from 'next';
import { ServicePage, ServiceSection, ServiceFacts } from '@/components/layout/ServicePage';
import { RETURN_DAYS } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Retour',
  description: `${RETURN_DAYS} dagen bedenktijd. Zo stuur je een bestelling terug.`,
};

export default function RetourPage() {
  return (
    <ServicePage
      eyebrow="Service"
      title="Retourneren"
      intro={`Je hebt ${RETURN_DAYS} dagen bedenktijd. Past je kraan toch niet bij je badkamer, dan stuur je hem terug.`}
    >
      <ServiceFacts
        facts={[
          { value: `${RETURN_DAYS} dagen`, label: 'Bedenktijd' },
          { value: 'Ongebruikt', label: 'In originele verpakking' },
          { value: 'Terugbetaling', label: 'Na ontvangst retour' },
        ]}
      />
      <ServiceSection title="Zo werkt het">
        <p>
          Neem binnen {RETURN_DAYS} dagen na ontvangst contact met ons op en geef aan dat je wilt retourneren.
          Daarna stuur je het product terug.
        </p>
      </ServiceSection>
      <ServiceSection title="Voorwaarden">
        <p>
          Het product is ongebruikt en niet gemonteerd geweest, en zit in de originele verpakking. Kranen die
          zijn geïnstalleerd of gebruikt, nemen we niet terug.
        </p>
      </ServiceSection>
      <ServiceSection title="Terugbetaling">
        <p>
          Zodra we je retour hebben ontvangen en gecontroleerd, betalen we het aankoopbedrag terug op de
          manier waarop je hebt betaald.
        </p>
      </ServiceSection>
    </ServicePage>
  );
}
