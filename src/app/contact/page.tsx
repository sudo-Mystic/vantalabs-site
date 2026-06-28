import { FlickerText } from "@/components/ui/FlickerText";

export default function ContactPage() {
  return (
    <main className="relative min-h-screen pt-40 px-6 md:px-12 pb-32 bg-background overflow-hidden flex items-center">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      
      <div className="max-w-screen-xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          <div>
            <h1 className="font-headline text-5xl md:text-7xl text-primary mb-6 text-balance">
              Let's <span className="italic text-primary/60">Talk</span>
            </h1>
            <p className="text-xl text-secondary leading-relaxed mb-16 max-w-md">
              Whether you're looking for an architectural overhaul, growth strategy, or a new product launch, we're ready to engineer the solution.
            </p>

            <div className="space-y-10">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[var(--color-primary)]/50 font-bold mb-2">General Inquiries</h4>
                <a href="mailto:hello@vantalabs.co" className="text-lg font-medium text-[var(--color-primary)] hover:text-[var(--color-primary)]/70 transition-colors">hello@vantalabs.co</a>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[var(--color-primary)]/50 font-bold mb-2">Location</h4>
                <p className="text-lg text-primary font-medium">Bangalore, Karnataka, India<br/><span className="text-secondary font-normal text-sm mt-1 block">Remote Worldwide Operations</span></p>
              </div>
            </div>
          </div>

          <div className="bg-surface-container/40 backdrop-blur-md border border-outline-variant/30 rounded-3xl p-8 lg:p-12 shadow-[0_8px_32px_rgba(0,0,0,0.1)]">
            <h3 className="text-2xl font-headline italic text-primary mb-8">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wide text-secondary ml-1">Name</label>
                  <input type="text" id="name" className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]/50 transition-all placeholder:text-secondary/30" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wide text-secondary ml-1">Email</label>
                  <input type="email" id="email" className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]/50 transition-all placeholder:text-secondary/30" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="company" className="text-xs font-bold uppercase tracking-wide text-secondary ml-1">Company (Optional)</label>
                <input type="text" id="company" className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]/50 transition-all placeholder:text-secondary/30" placeholder="Acme Corp" />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-wide text-secondary ml-1">Project Details</label>
                <textarea id="message" rows={4} className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-4 py-3 text-primary focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]/50 transition-all resize-none placeholder:text-secondary/30" placeholder="Tell us about what you want to build..."></textarea>
              </div>

              <button type="button" className="w-full mt-4 bg-primary text-on-primary py-4 rounded-xl font-bold tracking-wide hover:shadow-[0_0_20px_var(--color-primary)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
                Submit Inquiry
              </button>
            </form>
          </div>

        </div>
      </div>
    </main>
  );
}
