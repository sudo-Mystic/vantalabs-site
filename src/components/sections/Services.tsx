import { services } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Services() {
  return (
    <section id="services" className="py-16 sm:py-20">
      <Container>
        <ScrollReveal className="mb-10 flex items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Services</h2>
          <p className="max-w-md text-sm text-[var(--muted)]">Built for founders, product teams, and operators who need speed without chaos.</p>
        </ScrollReveal>
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 0.1}>
              <article className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 h-full">
                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="mt-3 text-sm text-[var(--muted)]">{service.description}</p>
                <ul className="mt-5 space-y-1 text-sm">
                  {service.outcomes.map((outcome) => (
                    <li key={outcome}>• {outcome}</li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
