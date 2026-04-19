"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Home() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="bg-background font-body text-on-surface selection:bg-primary selection:text-on-primary overflow-x-hidden">
      {/* Floating Frosty NavBar */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl z-50 bg-surface/60 backdrop-blur-[24px] border border-outline-variant/30 rounded-full shadow-[0px_8px_32px_rgba(0,0,0,0.08)]">
        <div className="flex justify-between items-center px-8 py-3 w-full">
          <div className="text-2xl font-bold tracking-tighter text-primary font-headline italic">
            VantaLabs
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a className="text-primary font-medium text-sm transition-colors duration-200" href="#">Services</a>
            <a className="text-secondary hover:text-primary text-sm transition-colors duration-200" href="#">Infrastructure</a>
            <a className="text-secondary hover:text-primary text-sm transition-colors duration-200" href="#">Engineering</a>
            <a className="text-secondary hover:text-primary text-sm transition-colors duration-200" href="#">Documentation</a>
          </div>
          <div className="flex items-center space-x-4">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="text-primary hover:text-secondary transition-colors"
                aria-label="Toggle Dark Mode"
              >
                <span className="material-symbols-outlined text-xl translate-y-0.5">
                  {theme === "dark" ? "light_mode" : "dark_mode"}
                </span>
              </button>
            )}
            <button className="bg-primary text-on-primary px-5 py-2 rounded-full text-xs font-medium tracking-tight hover:scale-105 active:scale-95 transition-transform duration-200">
              Contact Sales
            </button>
          </div>
        </div>
      </nav>
      {/* Hero Section */}
      <main className="relative min-h-screen pt-32 overflow-hidden bg-background">
        {/* Content Container */}
        <div className="relative z-30 max-w-screen-2xl mx-auto px-12 pt-16 md:pt-24">
          <div className="max-w-5xl">
            <h1 className="vanta-reveal font-headline text-6xl md:text-8xl lg:text-[7rem] leading-[0.9] tracking-[-0.03em] text-primary" style={{ animationDelay: "0.1s" }}>
              High-performance <span className="italic text-secondary">digital</span> infrastructure for <span className="italic text-secondary">enterprises.</span>
            </h1>
            <p className="vanta-reveal mt-12 text-lg md:text-xl text-primary/70 max-w-2xl leading-relaxed font-medium" style={{ animationDelay: "0.3s" }}>
              Engineering scalable solutions with technical precision. We provide robust architectural frameworks designed for reliability, efficiency, and high-load performance.
            </p>
            <div className="vanta-reveal mt-16 flex items-center space-x-8" style={{ animationDelay: "0.5s" }}>
              <button className="bg-primary text-on-primary px-14 py-5 rounded-full text-lg font-medium hover:scale-105 active:scale-95 transition-transform duration-300">
                View Systems
              </button>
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
              ref={(el) => { if (el) el.playbackRate = 1.25; }}
              autoPlay 
              className="w-full h-full object-cover grayscale brightness-[1.1] contrast-[1.2]" 
              loop 
              muted 
              playsInline
            >
              <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </main>
      {/* Expertise Section (Editorial Bento Grid) */}
      <section className="relative z-20 bg-background py-32 px-12">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 space-y-8">
            <h2 className="font-headline text-5xl md:text-7xl max-w-2xl leading-tight">
              Scalable architecture for <span className="italic">enterprise</span> systems.
            </h2>
            <p className="text-secondary max-w-xs text-sm uppercase tracking-widest leading-loose">
              Optimizing system performance through data-driven technical specifications.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Bento Item 1 */}
            <div className="md:col-span-8 bg-surface-container-low rounded-xl p-12 flex flex-col justify-between aspect-[16/9] hover:bg-surface-container transition-colors duration-500 group overflow-hidden relative">
              <div className="relative z-10">
                <span className="text-sm font-label uppercase tracking-widest text-secondary mb-4 block">System Architecture</span>
                <h3 className="text-4xl font-headline italic">Infrastructure Deployment</h3>
              </div>
              <img className="absolute right-0 bottom-0 w-2/3 h-2/3 object-cover opacity-50 group-hover:scale-105 transition-transform duration-700 pointer-events-none" alt="Abstract 3D architectural render with clean white lines and soft shadows minimal aesthetic" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVJZDI0lk24JvQEqn_oj64W4uoZPooeB4pJR_qK3tz3OLx8ltCQ3GeHeWtajmqpYCnGd02OyKobduptdAu8WiKJUZl9Ovbwlnatw5JznTi1GVDEf9tJLqy_HFp6VY_phBmghq7i5gZazjAzoDkXWt-I2LJgM3qYTEMZUqascLmOkaqPPRDF2F6rim6dQjm7Kw-WetLdnmti-hYhQbRNvABYQpZHM-MKkMOtO1vOHPnODHHhvUOlKogW1Wvj2bTiSc1syYMsLYYtpnE" />
            </div>
            {/* Bento Item 2 */}
            <div className="md:col-span-4 bg-surface rounded-xl p-12 flex flex-col justify-end aspect-[4/5] hover:bg-surface-container-high transition-colors duration-500">
              <span className="text-sm font-label uppercase tracking-widest text-secondary mb-4 block">Standardization</span>
              <h3 className="text-3xl font-headline">Technical<br /><span className="italic">Integrity</span></h3>
            </div>
            {/* Bento Item 3 */}
            <div className="md:col-span-4 bg-primary text-on-primary rounded-xl p-12 flex flex-col aspect-[4/5] justify-between">
              <span className="material-symbols-outlined text-4xl">settings_input_component</span>
              <div>
                <h3 className="text-3xl font-headline italic mb-4">Precision Engineering</h3>
                <p className="text-on-primary/60 text-sm leading-relaxed">Eliminating redundancy to maximize throughput and operational efficiency.</p>
              </div>
            </div>
            {/* Bento Item 4 */}
            <div className="md:col-span-8 bg-surface-container-lowest rounded-xl p-12 flex flex-col justify-between aspect-[16/9] shadow-[0px_20px_40px_rgba(0,0,0,0.02)] border border-outline-variant/10">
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
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-surface py-24 border-t border-outline-variant">
        <div className="max-w-screen-2xl mx-auto px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-12 md:space-y-0">
            <div className="space-y-6">
              <div className="text-2xl font-black text-primary font-headline italic">VantaLabs</div>
              <p className="text-secondary max-w-sm text-sm leading-relaxed">
                A technical laboratory focused on engineering high-availability software and scalable digital infrastructure.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-16">
              <div className="space-y-4">
                <h4 className="text-xs font-label uppercase tracking-widest text-primary font-bold">Solutions</h4>
                <ul className="space-y-2">
                  <li><a className="text-sm text-secondary hover:text-primary transition-colors" href="#">Infrastructure</a></li>
                  <li><a className="text-sm text-secondary hover:text-primary transition-colors" href="#">Deployment</a></li>
                  <li><a className="text-sm text-secondary hover:text-primary transition-colors" href="#">Specifications</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-xs font-label uppercase tracking-widest text-primary font-bold">Resources</h4>
                <ul className="space-y-2">
                  <li><a className="text-sm text-secondary hover:text-primary transition-colors" href="#">Documentation</a></li>
                  <li><a className="text-sm text-secondary hover:text-primary transition-colors" href="#">Case Studies</a></li>
                  <li><a className="text-sm text-secondary hover:text-primary transition-colors" href="#">Support</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-24 pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center text-xs text-secondary uppercase tracking-widest space-y-4 md:space-y-0">
            <div>© 2024 VantaLabs. All rights reserved.</div>
            <div className="flex space-x-8">
              <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
              <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
              <a className="hover:text-primary transition-colors" href="#">Data Processing</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
