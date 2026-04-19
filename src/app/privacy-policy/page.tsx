export default function PrivacyPolicyPage() {
  return (
    <main className="relative min-h-screen pt-40 px-12 pb-32 bg-background">
      <div className="max-w-screen-md mx-auto">
        <h1 className="font-headline text-5xl md:text-6xl text-primary mb-8">
           Privacy Policy
        </h1>
        <div className="prose prose-invert text-secondary space-y-6">
          <p>
            At VantaLabs, we take your privacy seriously. This privacy policy describes how your personal information is collected, used, and shared when you visit or make a purchase from our website.
          </p>
          <h3 className="text-primary font-bold pt-6 text-xl">1. Information We Collect</h3>
          <p>
            When you visit the Site, we automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies that are installed on your device.
          </p>
          <h3 className="text-primary font-bold pt-6 text-xl">2. How Do We Use Your Info?</h3>
          <p>
            We use the data collected to fulfill contracts, communicate globally with you, and screen our orders for potential risk or fraud.
          </p>
          <p className="pt-12 text-sm">Last Updated: October 2024</p>
        </div>
      </div>
    </main>
  );
}
