export default function PrivacyPolicyPage() {
  return (
    <main className="relative min-h-screen pt-40 px-6 pb-32 bg-background">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-headline text-4xl md:text-5xl italic text-primary mb-6">Privacy Policy</h1>
        <p className="text-sm uppercase tracking-widest text-primary/50 mb-16">Last Updated: October 2023</p>
        
        <div className="space-y-12 text-secondary leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">1. Information We Collect</h2>
            <p>We collect information that you provide directly to us when you fill out forms, request support, or communicate with us. This may include your name, email address, company name, and project details.</p>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">2. How We Use Your Information</h2>
            <p>We use the information we collect to operate, maintain, and provide the features and functionality of our services, as well as to communicate directly with you, respond to your inquiries, and fulfill your requests.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">3. Data Protection</h2>
            <p>We implement commercially reasonable technical, administrative, and organizational measures to protect your personal information both online and offline from loss, misuse, and unauthorized access, disclosure, alteration, or destruction.</p>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">4. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@vantalabs.co" className="text-primary hover:underline underline-offset-4">privacy@vantalabs.co</a>.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
