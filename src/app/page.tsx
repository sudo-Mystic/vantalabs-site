import Link from "next/link";
import { assets } from "@/lib/assets";
import { FlickerText } from "@/components/ui/FlickerText";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function Home() {
  return (
    <div className="bg-background font-body text-on-surface selection:bg-primary selection:text-on-primary overflow-x-hidden">

      {/* Hero Section */}
      <main className="relative min-h-screen pt-32 overflow-hidden bg-background">
        {/* Content Container */}
        <div className="relative z-30 max-w-screen-2xl mx-auto px-12 pt-16 md:pt-24">
          <div className="max-w-5xl">
            <h1 className="font-headline text-6xl md:text-8xl lg:text-[7rem] leading-[0.9] tracking-[-0.03em] text-primary" style={{ animationDelay: "0.1s" }}>
              <FlickerText text="High-performance " />
              <span className="italic text-secondary"><FlickerText text="digital " /></span>
              <FlickerText text="infrastructure for " />
              <span className="italic text-secondary"><FlickerText text="enterprises." /></span>
            </h1>
            <p className="vanta-reveal mt-12 text-lg md:text-xl text-primary/70 max-w-2xl leading-relaxed font-medium" style={{ animationDelay: "0.3s" }}>
              Engineering scalable solutions with technical precision. We provide robust architectural frameworks designed for reliability, efficiency, and high-load performance.
            </p>
            <div className="vanta-reveal mt-16 flex items-center space-x-8" style={{ animationDelay: "0.5s" }}>
              <Link href="/services" className="inline-block bg-primary text-on-primary px-14 py-5 rounded-full text-lg font-medium hover:scale-105 active:scale-95 transition-transform duration-300">
                View Systems
              </Link>
            </div>
          </div>
        </div>
        {/* Cinematic Ambient Video Background */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
          {/* Heavy wash to ensure all text is perfectly readable while keeping the video motion */}
          <div className="absolute inset-0 bg-background/80 z-20"></div>
          {/* Soft fade at the very bottom to blend uniquely into the next section */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent z-30"></div>
          
          <div className="w-full h-full">
            <video 
              autoPlay 
              className="w-full h-full object-cover grayscale brightness-[1.1] contrast-[1.2]" 
              loop 
              muted 
              playsInline
            >
              <source src={assets.video.heroBackground} type="video/mp4" />
            </video>
          </div>
        </div>
      </main>
      {/* Expertise Section (Editorial Bento Grid) */}
      <section className="relative z-20 bg-background py-32 px-12 overflow-hidden">
        <div className="max-w-screen-2xl mx-auto">
          <ScrollReveal className="flex flex-col md:flex-row justify-between items-end mb-24 space-y-8">
            <h2 className="font-headline text-5xl md:text-7xl max-w-2xl leading-tight">
              Scalable architecture for <span className="italic">enterprise</span> systems.
            </h2>
            <p className="text-secondary max-w-xs text-sm uppercase tracking-widest leading-loose">
              Optimizing system performance through data-driven technical specifications.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Bento Item 1 */}
            <ScrollReveal delay={0.1} className="md:col-span-8 bg-surface-container-low rounded-xl p-12 flex flex-col justify-between aspect-[16/9] hover:bg-surface-container transition-colors duration-500 group overflow-hidden relative">
              <div className="relative z-10">
                <span className="text-sm font-label uppercase tracking-widest text-secondary mb-4 block">System Architecture</span>
                <h3 className="text-4xl font-headline italic">Infrastructure Deployment</h3>
              </div>
              <img className="absolute right-0 bottom-0 w-2/3 h-2/3 object-cover opacity-50 group-hover:scale-105 transition-transform duration-700 pointer-events-none" alt="Abstract 3D architectural render with clean white lines and soft shadows minimal aesthetic" src={assets.images.bentoArchitecture} />
            </ScrollReveal>
            {/* Bento Item 2 */}
            <ScrollReveal delay={0.2} className="md:col-span-4 bg-surface rounded-xl p-12 flex flex-col justify-end aspect-[4/5] hover:bg-surface-container-high transition-colors duration-500">
              <span className="text-sm font-label uppercase tracking-widest text-secondary mb-4 block">Standardization</span>
              <h3 className="text-3xl font-headline">Technical<br /><span className="italic">Integrity</span></h3>
            </ScrollReveal>
            {/* Bento Item 3 */}
            <ScrollReveal delay={0.3} className="md:col-span-4 bg-primary text-on-primary rounded-xl p-12 flex flex-col aspect-[4/5] justify-between">
              <span className="material-symbols-outlined text-4xl">settings_input_component</span>
              <div>
                <h3 className="text-3xl font-headline italic mb-4">Precision Engineering</h3>
                <p className="text-on-primary/60 text-sm leading-relaxed">Eliminating redundancy to maximize throughput and operational efficiency.</p>
              </div>
            </ScrollReveal>
            {/* Bento Item 4 */}
            <ScrollReveal delay={0.4} className="md:col-span-8 bg-surface-container-lowest rounded-xl p-12 flex flex-col justify-between aspect-[16/9] shadow-[0px_20px_40px_rgba(0,0,0,0.02)] border border-outline-variant/10">
              <div className="flex justify-between items-start">
                <h3 className="text-4xl font-headline max-w-md">Optimizing <span className="italic">latency</span> and system reliability metrics.</h3>
                <span className="material-symbols-outlined text-3xl text-secondary">analytics</span>
              </div>
              <div className="flex space-x-12">
                <div>
                  <div className="text-2xl font-headline">0.4s</div>
                  <div className="text-xs text-secondary uppercase tracking-widest">Latency Target</div>
                </div>
                <div>
                  <div className="text-2xl font-headline">99.9%</div>
                  <div className="text-xs text-secondary uppercase tracking-widest">SLA Commitment</div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
