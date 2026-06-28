import { processSteps } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Process() {
  return (
    <section id="process" className="py-16 sm:py-20">
      <Container>
        <ScrollReveal>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">How We Work</h2>
        </ScrollReveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {processSteps.map((item, index) => (
            <ScrollReveal key={item.step} delay={index * 0.1}>
              <article className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 h-full">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">{item.step}</p>
                <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-[var(--muted)]">{item.description}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
