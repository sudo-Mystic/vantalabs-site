export default function ContactPage() {
  return (
    <main className="relative min-h-screen pt-40 px-12 pb-32 overflow-hidden bg-background">
      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row gap-16">
        <div className="flex-1">
          <h1 className="font-headline text-6xl md:text-8xl leading-tight text-primary mb-8">
            Get in touch.
          </h1>
          <p className="text-xl text-secondary max-w-md leading-relaxed mb-12">
            Partner with VantaLabs to engineer scalable backends, deploy performant frontends, and elevate your infrastructure.
          </p>
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-primary font-label">General Inquiries</h3>
              <p className="text-secondary mt-1">hello@vantalabs.com</p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-primary font-label">Support</h3>
              <p className="text-secondary mt-1">support@vantalabs.com</p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 bg-surface-container-low rounded-2xl p-10 border border-outline-variant/30">
          <form className="space-y-6 flex flex-col">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-secondary font-bold" htmlFor="name">Name</label>
              <input 
                id="name"
                className="w-full bg-background border border-outline-variant/50 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-primary transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-secondary font-bold" htmlFor="email">Email</label>
              <input 
                id="email"
                type="email"
                className="w-full bg-background border border-outline-variant/50 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-primary transition-colors"
                placeholder="john@company.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-secondary font-bold" htmlFor="message">Message</label>
              <textarea 
                id="message"
                rows={5}
                className="w-full bg-background border border-outline-variant/50 rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="Tell us about your project..."
              />
            </div>
            <button type="button" className="bg-primary text-on-primary w-full py-4 rounded-xl font-bold tracking-tight hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200 mt-4">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
