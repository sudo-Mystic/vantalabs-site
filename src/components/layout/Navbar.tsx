import { navLinks } from "@/lib/content";
import { Container } from "@/components/ui/Container";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--surface)]/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <a href="#top" className="text-lg font-bold tracking-tight">
          VantaLabs
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-[var(--muted)] transition hover:text-[var(--foreground)]">
              {link.label}
            </a>
          ))}
        </nav>
      </Container>
    </header>
  );
}
