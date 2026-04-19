export default function DataProcessingPage() {
  return (
    <main className="relative min-h-screen pt-40 px-12 pb-32 bg-background">
      <div className="max-w-screen-md mx-auto">
        <h1 className="font-headline text-5xl md:text-6xl text-primary mb-8">
           Data Processing Agreement
        </h1>
        <div className="prose prose-invert text-secondary space-y-6">
          <p>
            This Data Processing Agreement details our obligations regarding the processing of your data, adhering strictly to global compliance architectures such as GDPR and CCPA.
          </p>
          <h3 className="text-primary font-bold pt-6 text-xl">1. Scope of Processing</h3>
          <p>
            We process personal data solely for the purposes described in our main services agreement. We utilize robust encryption mechanisms in transit and at rest.
          </p>
          <h3 className="text-primary font-bold pt-6 text-xl">2. Sub-processors</h3>
          <p>
            VantaLabs engages tier-1 cloud infrastructure providers as sub-processors, ensuring they maintain the highest infrastructural security standards equivalent to or greater than our own.
          </p>
          <p className="pt-12 text-sm">Last Updated: October 2024</p>
        </div>
      </div>
    </main>
  );
}
