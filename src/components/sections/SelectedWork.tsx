import { featuredWork } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function SelectedWork() {
  return (
    <section id="work" className="py-16 sm:py-20">
      <Container>
        <ScrollReveal>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Selected Work</h2>
        </ScrollReveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {featuredWork.map((project, index) => (
            <ScrollReveal key={project.title} delay={index * 0.1}>
              <article className="group h-full rounded-2xl border border-[var(--line)] p-6 transition hover:-translate-y-1 hover:border-[var(--foreground)]">
                <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">{project.category}</p>
                <h3 className="mt-3 text-xl font-semibold">{project.title}</h3>
                <p className="mt-3 text-sm text-[var(--muted)]">{project.summary}</p>
                <p className="mt-4 text-sm font-semibold">{project.impact}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
