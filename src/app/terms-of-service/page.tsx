export default function TermsOfServicePage() {
  return (
    <main className="relative min-h-screen pt-40 px-12 pb-32 bg-background">
      <div className="max-w-screen-md mx-auto">
        <h1 className="font-headline text-5xl md:text-6xl text-primary mb-8">
           Terms of Service
        </h1>
        <div className="prose prose-invert text-secondary space-y-6">
          <p>
            These Terms of Service govern your use of the website located at VantaLabs and any related services provided by VantaLabs.
          </p>
          <h3 className="text-primary font-bold pt-6 text-xl">1. Limitations</h3>
          <p>
            In no event shall VantaLabs or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on VantaLabs's website.
          </p>
          <h3 className="text-primary font-bold pt-6 text-xl">2. Revisions and Errata</h3>
          <p>
            The materials appearing on VantaLabs's website could include technical, typographical, or photographic errors. VantaLabs does not warrant that any of the materials on its website are accurate, complete or current.
          </p>
          <p className="pt-12 text-sm">Last Updated: October 2024</p>
        </div>
      </div>
    </main>
  );
}
