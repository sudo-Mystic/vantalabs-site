import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-surface py-24 border-t border-outline-variant mt-auto">
      <div className="max-w-screen-2xl mx-auto px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-12 md:space-y-0">
          <div className="space-y-6">
            <Link href="/" className="block text-2xl font-black text-primary font-headline italic">VantaLabs</Link>
            <p className="text-secondary max-w-sm text-sm leading-relaxed">
              A technical laboratory focused on engineering high-availability software and scalable digital infrastructure.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-16">
            <div className="space-y-4">
              <h4 className="text-xs font-label uppercase tracking-widest text-primary font-bold">Solutions</h4>
              <ul className="space-y-2">
                <li><Link className="text-sm text-secondary hover:text-primary transition-colors" href="/services">Services</Link></li>
                <li><Link className="text-sm text-secondary hover:text-primary transition-colors" href="/work">Work</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-label uppercase tracking-widest text-primary font-bold">Company</h4>
              <ul className="space-y-2">
                <li><Link className="text-sm text-secondary hover:text-primary transition-colors" href="/about">About Us</Link></li>
                <li><Link className="text-sm text-secondary hover:text-primary transition-colors" href="/contact">Contact Us</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-24 pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center text-xs text-secondary uppercase tracking-widest space-y-4 md:space-y-0">
          <div>© {new Date().getFullYear()} VantaLabs. All rights reserved.</div>
          <div className="flex space-x-8 flex-wrap gap-y-4">
            <Link className="hover:text-primary transition-colors" href="/privacy-policy">Privacy Policy</Link>
            <Link className="hover:text-primary transition-colors" href="/terms-of-service">Terms of Service</Link>
            <Link className="hover:text-primary transition-colors" href="/data-processing">Data Processing</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
