import { PROCESS_STEPS } from '../data/agencyData';

export default function Process() {
  return (
    <section className="border-t border-[#EAE1D9] bg-[#F4EEE8]/55 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#B5735F]">How We Work</p>
          <h2 className="font-display headline-balance mt-2 text-3xl font-semibold tracking-tight text-[#35312F] sm:text-4xl">
            Our Process
          </h2>
        </div>

        {/* Horizontal timeline on desktop, vertical timeline on mobile */}
        <div className="relative mt-12">
          {/* Desktop horizontal connector */}
          <div
            aria-hidden="true"
            className="absolute left-8 right-8 top-6 hidden h-px bg-[#EBC1B2] md:block"
          />
          {/* Mobile vertical connector */}
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-6 top-6 w-px bg-[#EBC1B2] md:hidden"
          />

          <ol className="grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6">
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className="relative flex items-start gap-5 md:block">
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#EBC1B2] bg-[#FFFEFC] text-sm font-semibold text-[#35312F] tabular-nums shadow-xs">
                  {step.number}
                </div>

                <div className="min-w-0 md:mt-5">
                  <h3 className="font-display text-xl font-semibold text-[#35312F]">
                    {step.number} — {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6E6661]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
