import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';

interface ServicePageProps {
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}

export function ServicePage({ eyebrow, title, intro, children }: ServicePageProps) {
  return (
    <div className="py-10 lg:py-16">
      <Container>
        <nav className="mb-8 flex items-center gap-1.5 text-xs text-[#5A5A5A]">
          <Link href="/" className="hover:text-[#1A1A1A]">Home</Link>
          <ChevronRight size={12} />
          <span className="font-medium text-[#1A1A1A]">{title}</span>
        </nav>

        <div className="max-w-3xl">
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[#C9A96E]">{eyebrow}</p>
          <h1 className="text-3xl font-bold lg:text-4xl">{title}</h1>
          <p className="mt-4 text-base leading-relaxed text-[#5A5A5A]">{intro}</p>
          <div className="mt-10 space-y-10">{children}</div>
        </div>
      </Container>
    </div>
  );
}

export function ServiceSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-[#E7E5E1] pt-8">
      <h2 className="text-lg font-bold text-[#1A1A1A]">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#5A5A5A]">{children}</div>
    </section>
  );
}

export function ServiceFacts({ facts }: { facts: { value: string; label: string }[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {facts.map((f) => (
        <div key={f.label} className="rounded-2xl bg-[#F6F5F3] p-5">
          <p className="text-2xl font-bold text-[#1A1A1A]">{f.value}</p>
          <p className="mt-1 text-xs uppercase tracking-wider text-[#5A5A5A]">{f.label}</p>
        </div>
      ))}
    </div>
  );
}
