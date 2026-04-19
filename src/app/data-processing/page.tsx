export default function DataProcessingPage() {
  return (
    <main className="relative min-h-screen pt-40 px-6 pb-32 bg-background">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl italic text-primary mb-6">Data Processing Agreement</h1>
        <p className="text-sm uppercase tracking-widest text-primary/50 mb-16">Last Updated: October 2023</p>
        
        <div className="space-y-12 text-secondary leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">1. Definitions</h2>
            <p>In this Data Processing Agreement, "Customer Data" means any personal data that VantaLabs processes on behalf of the Customer in the course of providing services.</p>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">2. Processing of Customer Data</h2>
            <p>VantaLabs shall only process Customer Data on behalf of and in accordance with the Customer's documented instructions. VantaLabs shall ensure that persons authorized to process the personal data have committed themselves to confidentiality.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">3. Security Measures</h2>
            <p>Taking into account the state of the art, the costs of implementation and the nature, scope, context and purposes of Processing as well as the risk of varying likelihood and severity for the rights and freedoms of natural persons, VantaLabs shall implement appropriate technical and organizational measures to ensure a level of security appropriate to the risk.</p>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">4. Sub-processors</h2>
            <p>The Customer provides general authorization for VantaLabs to engage sub-processors to process personal data. VantaLabs shall inform the Customer of any intended changes concerning the addition or replacement of other sub-processors.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
