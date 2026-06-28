import { featuredWork } from "@/lib/content";
import { assets } from "@/lib/assets";
import Link from "next/link";
import { FlickerText } from "@/components/ui/FlickerText";

export default function WorkPage() {
  return (
    <main className="relative min-h-screen pt-40 px-6 md:px-12 pb-32 bg-background overflow-hidden">
      <div className="max-w-screen-xl mx-auto">
        <h1 className="font-headline text-5xl md:text-7xl text-primary mb-8">
           <FlickerText text="Selected " /><br/><span className="italic text-primary/60"><FlickerText text="Case Studies" /></span>
        </h1>
        <p className="text-xl text-secondary max-w-2xl leading-relaxed mb-24">
          High-impact products and engineered solutions spanning healthcare, commerce, and enterprise infrastructure.
        </p>

        <div className="space-y-32">
          {featuredWork.map((work, idx) => (
            <div key={idx} className="group flex flex-col md:flex-row gap-12 md:gap-24 items-center">
              <div className={`w-full md:w-3/5 aspect-[16/10] overflow-hidden rounded-3xl border border-outline-variant/30 relative bg-surface-container ${idx % 2 !== 0 ? 'md:order-2' : ''}`}>
                <img src={assets.images.placeholderWide} alt={work.title} className="w-full h-full object-cover opacity-60 grayscale group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-end p-8">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                    <span className="text-xs uppercase tracking-widest text-primary font-bold bg-surface-container px-3 py-1 rounded-full mb-3 inline-block shadow-lg border border-outline-variant/50">Impact</span>
                    <p className="text-lg md:text-2xl text-primary font-medium">{work.impact}</p>
                  </div>
                </div>
              </div>
              <div className={`w-full md:w-2/5 ${idx % 2 !== 0 ? 'md:order-1' : ''}`}>
                <span className="text-xs uppercase tracking-widest text-primary/60 font-label mb-4 block">
                  {work.category}
                </span>
                <h3 className="text-3xl md:text-4xl font-headline italic text-primary mb-6">
                  {work.title}
                </h3>
                <p className="text-lg text-secondary leading-relaxed mb-8">
                  {work.summary}
                </p>
                <div className="flex items-center text-sm font-medium text-primary cursor-pointer hover:underline underline-offset-4 w-max">
                  View Full Case Study <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-40 text-center bg-surface-container/30 border border-outline-variant/30 rounded-3xl p-16 md:p-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
          <h2 className="text-3xl md:text-5xl font-headline text-primary mb-6 relative z-10">Ready to build?</h2>
          <p className="text-secondary max-w-lg mx-auto mb-10 relative z-10">Let's discuss how VantaLabs can accelerate your digital roadmap.</p>
          <Link href="/contact" className="inline-block bg-primary text-on-primary px-8 py-4 rounded-full text-sm font-bold tracking-tight hover:scale-105 transition-transform duration-200 relative z-10 shadow-lg shadow-primary/20">
            Start a Conversation
          </Link>
        </div>
      </div>
    </main>
  );
}
