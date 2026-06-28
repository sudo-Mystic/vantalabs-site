import { services } from "@/lib/content";
import { FlickerText } from "@/components/ui/FlickerText";

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen pt-40 px-6 md:px-12 pb-32 bg-background overflow-hidden">
      <div className="max-w-screen-xl mx-auto relative z-10">
        <div className="mb-20 max-w-3xl">
          <h1 className="font-headline text-5xl md:text-7xl text-primary mb-6">
            <FlickerText text="Engineering " /><span className="italic text-primary/60"><FlickerText text="Capabilities" /></span>
          </h1>
          <p className="text-xl text-secondary leading-relaxed">
            We operate at the nexus of design and infrastructure, providing specialized interventions that modernize your digital footprint.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div key={idx} className="group relative bg-surface-container-low border border-outline-variant/30 rounded-3xl p-8 overflow-hidden hover:bg-surface-container transition-colors duration-500">
              <div className="absolute top-0 right-0 p-8 text-primary/10 font-headline text-8xl italic group-hover:text-primary/20 transition-colors duration-500 pointer-events-none">
                0{idx + 1}
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-primary mb-4 relative z-10">{service.title}</h3>
              <p className="text-secondary mb-8 relative z-10 min-h-[80px]">{service.description}</p>
              
              <div className="relative z-10">
                <h4 className="text-xs uppercase tracking-widest text-primary/60 font-label mb-4">Outcomes</h4>
                <ul className="space-y-3">
                  {service.outcomes.map((outcome, i) => (
                    <li key={i} className="flex items-start text-sm text-secondary">
                        <span className="material-symbols-outlined text-sm text-primary mr-2 mt-0.5">check</span>
                        {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
