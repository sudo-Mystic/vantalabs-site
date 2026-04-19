import { assets } from "@/lib/assets";

export default function WorkPage() {
  return (
    <main className="relative min-h-screen pt-40 px-12 pb-32 overflow-hidden bg-background">
      <div className="max-w-screen-2xl mx-auto">
        <h1 className="font-headline text-6xl md:text-8xl leading-tight text-primary mb-8">
           Work
        </h1>
        <p className="text-xl text-secondary max-w-2xl leading-relaxed mb-24">
          High-impact products and engineered solutions spanning healthcare, commerce, and enterprise infrastructure.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Example Item */}
          <div className="group cursor-pointer">
            <div className="aspect-[4/3] rounded-xl overflow-hidden mb-6 bg-surface-container-low border border-outline-variant/30">
              <img src={assets.images.placeholderSquare} alt="Work 1" className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700" />
            </div>
            <h3 className="text-2xl font-headline italic mb-2">Finance Systems Re-architecture</h3>
            <p className="text-secondary mb-4">Reduced operational latency by 45% utilizing clustered microservices.</p>
            <span className="text-xs uppercase tracking-widest text-primary border border-primary/30 rounded-full px-3 py-1">Fintech</span>
          </div>

          <div className="group cursor-pointer">
            <div className="aspect-[4/3] rounded-xl overflow-hidden mb-6 bg-surface-container-low border border-outline-variant/30">
              <img src={assets.images.placeholderSquare} alt="Work 2" className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700" />
            </div>
            <h3 className="text-2xl font-headline italic mb-2">Blockchain Integration Protocol</h3>
            <p className="text-secondary mb-4">Engineered a highly available distributed ledger network.</p>
            <span className="text-xs uppercase tracking-widest text-primary border border-primary/30 rounded-full px-3 py-1">Web3</span>
          </div>
        </div>
      </div>
    </main>
  );
}
