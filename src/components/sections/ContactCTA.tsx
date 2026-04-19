import { Container } from "@/components/ui/Container";

export function ContactCTA() {
  return (
    <section id="contact" className="py-16 sm:py-20">
      <Container>
        <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-8 sm:p-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Let’s build</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Need a product partner for your next launch, redesign, or growth sprint?
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-[var(--muted)]">
            Tell us what you are shipping, what success looks like, and where your current constraints are.
          </p>
          <a
            href="mailto:hello@vantalabs.dev"
            className="mt-7 inline-flex rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-semibold text-[var(--background)] transition hover:opacity-90"
          >
            hello@vantalabs.dev
          </a>
        </div>
      </Container>
    </section>
  );
}
