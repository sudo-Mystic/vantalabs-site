import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden py-20 sm:py-28">
      <Container>
        <p className="mb-5 inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-1 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
          Product engineering for ambitious teams
        </p>
        <h1 className="max-w-4xl font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
          We design and build high-impact web products that scale with your business.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-[var(--muted)]">
          VantaLabs helps founders and growth teams turn strategic bets into shipping software,
          with maintainable architecture and a conversion-first product mindset.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#contact"
            className="rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-semibold text-[var(--background)] transition hover:opacity-90"
          >
            Start a Project
          </a>
          <a
            href="#work"
            className="rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold transition hover:border-[var(--foreground)]"
          >
            View Work
          </a>
        </div>
      </Container>
    </section>
  );
}
