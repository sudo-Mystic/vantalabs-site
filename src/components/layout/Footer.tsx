import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] py-10">
      <Container className="flex flex-col gap-3 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <p>VantaLabs. Digital products engineered for measurable outcomes.</p>
        <p>© {new Date().getFullYear()} VantaLabs</p>
      </Container>
    </footer>
  );
}
