export default function TermsOfServicePage() {
  return (
    <main className="relative min-h-screen pt-40 px-6 pb-32 bg-background">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl italic text-primary mb-6">Terms of Service</h1>
        <p className="text-sm uppercase tracking-widest text-primary/50 mb-16">Last Updated: October 2023</p>
        
        <div className="space-y-12 text-secondary leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">1. Acceptance of Terms</h2>
            <p>By accessing or using our websites and services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.</p>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">2. Use License</h2>
            <p>Permission is granted to temporarily download one copy of the materials (information or software) on VantaLabs' website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">3. Disclaimer</h2>
            <p>The materials on VantaLabs' website are provided on an 'as is' basis. VantaLabs makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">4. Limitations</h2>
            <p>In no event shall VantaLabs or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on VantaLabs' website.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
