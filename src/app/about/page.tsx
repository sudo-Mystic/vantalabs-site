import { processSteps } from "@/lib/content";
import { assets } from "@/lib/assets";

import { FlickerText } from "@/components/ui/FlickerText";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen pt-40 px-6 md:px-12 pb-32 bg-background overflow-hidden">
      <div className="max-w-screen-xl mx-auto">
        <h1 className="font-headline text-5xl md:text-7xl text-primary mb-8 text-balance">
           <FlickerText text="Building the " /><br/><span className="italic text-primary/60"><FlickerText text="Digital Frontier" /></span>
        </h1>
        <p className="text-xl text-secondary max-w-2xl leading-relaxed mb-24">
          VantaLabs is a unified collective of product engineers and strategists building the future of scalable digital infrastructure. We discard legacy paradigms for what comes next.
        </p>

        <div className="aspect-[21/9] w-full rounded-3xl overflow-hidden relative border border-outline-variant/30 mb-32 group bg-surface-container">
          <img src={assets.images.placeholderWide} alt="About VantaLabs" className="object-cover w-full h-full grayscale opacity-60 group-hover:opacity-100 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-[2s]" />
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-headline italic text-primary mb-4">Our Methodology</h2>
          <p className="text-secondary max-w-xl leading-relaxed text-lg">A battle-tested engineering process designed to reduce risk, eliminate technical debt, and accelerate time to market.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12">
          {processSteps.map((step) => (
            <div key={step.step} className="relative">
              <span className="absolute -top-12 -left-6 md:-left-8 text-[8rem] font-headline italic text-primary-[0.03] text-surface-container select-none pointer-events-none z-0">
                {step.step}
              </span>
              <div className="relative z-10 pt-12 border-t border-outline-variant/30">
                <h3 className="text-xl font-bold text-primary mb-3 uppercase tracking-wider">{step.title}</h3>
                <p className="text-secondary leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
