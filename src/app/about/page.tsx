import { assets } from "@/lib/assets";

export default function AboutPage() {
  return (
    <main className="relative min-h-screen pt-40 px-12 pb-32 overflow-hidden bg-background">
      <div className="max-w-screen-2xl mx-auto">
        <h1 className="font-headline text-6xl md:text-8xl leading-tight text-primary mb-8">
           About Us
        </h1>
        <p className="text-xl text-secondary max-w-2xl leading-relaxed mb-16">
          We are VantaLabs. A unified collective of product engineers and strategists building the future of scalable digital infrastructure.
        </p>
        
        <div className="aspect-[21/9] w-full rounded-2xl overflow-hidden relative border border-outline-variant/30">
          <img src={assets.images.placeholderWide} alt="About VantaLabs" className="object-cover w-full h-full grayscale opacity-80" />
        </div>
      </div>
    </main>
  );
}
