import { ArrowRight } from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';

export default function Hero() {
  return (
    <section id="home" className="relative bg-[#FFFEFC] py-14 sm:py-20 lg:py-24">
      {/* Soft Peach Architectural Accent Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-6 -z-0 h-[340px] w-[340px] rounded-full bg-[#F6DDD3]/55 blur-3xl sm:h-[460px] sm:w-[460px]"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Core Agency Proposition */}
        <div className="min-w-0 lg:col-span-6">
          <p className="mb-4 text-sm font-medium tracking-wide text-[#B5735F]">
            {AGENCY_INFO.tagline}
          </p>

          <h1 className="font-display headline-balance text-[clamp(2.25rem,4.5vw,3.85rem)] font-semibold leading-[1.12] tracking-tight text-[#35312F]">
            Your Vision. Our Digital Craft.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6E6661] sm:text-lg">
            We design and develop modern websites that help businesses build a stronger online presence.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#C98773] px-6 py-3 text-sm font-semibold text-[#231F1D] transition-colors duration-200 hover:bg-[#B5735F] hover:text-[#FFFEFC] whitespace-nowrap shrink-0"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#35312F]/25 bg-[#FFFEFC] px-6 py-3 text-sm font-semibold text-[#35312F] transition-colors duration-200 hover:border-[#C98773] hover:bg-[#F6DDD3]/50 whitespace-nowrap shrink-0"
            >
              Start a Project
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#EAE1D9] pt-6 text-xs font-medium text-[#6E6661] sm:text-sm">
            <span>Custom Web Design</span>
            <span aria-hidden="true" className="text-[#C98773]">·</span>
            <span>Responsive Frontend</span>
            <span aria-hidden="true" className="text-[#C98773]">·</span>
            <span>Independent Creative Team</span>
          </div>
        </div>

        {/* Right Column: Floating Browser-Window Composition */}
        <div className="relative min-w-0 lg:col-span-6">
          <div className="relative mx-auto max-w-xl rounded-2xl bg-[#F6DDD3]/65 p-4 sm:p-6">
            {/* Soft geometric decorative arch */}
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-24 w-24 rounded-2xl border border-[#EBC1B2] bg-[#FFFEFC]/60 sm:h-28 sm:w-28"
            />

            {/* Primary Browser Window Preview */}
            <div className="relative overflow-hidden rounded-xl border border-[#EAE1D9] bg-[#FFFEFC] shadow-[0_18px_40px_-20px_rgba(53,49,47,0.22)]">
              {/* Browser Window Chrome */}
              <div className="flex items-center justify-between border-b border-[#EAE1D9] bg-[#F4EEE8]/80 px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EBC1B2]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C98773]/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#89817C]/45" />
                </div>
                <span className="truncate text-[11px] font-medium text-[#6E6661]">
                  concept-interiors.mikodigital.studio
                </span>
                <span className="w-8" aria-hidden="true" />
              </div>

              {/* Browser Canvas */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EEE8]">
                <img
                  src="/src/assets/images/project_interior_design_1796531040776.jpg"
                  alt="Floating website preview of a minimalist interior design studio concept"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#35312F]/75 via-[#35312F]/25 to-transparent p-4 text-[#FFFEFC]">
                  <p className="text-xs font-medium text-[#F6DDD3]">
                    Interior Design · Concept Preview
                  </p>
                  <p className="font-display mt-0.5 text-base font-medium sm:text-lg">
                    Spaces Shaped Around Natural Light
                  </p>
                </div>
              </div>
            </div>

            {/* Secondary Floating Browser Card */}
            <div className="relative z-10 ml-auto -mt-8 mr-1 w-[82%] max-w-[300px] overflow-hidden rounded-xl border border-[#EAE1D9] bg-[#FFFEFC] shadow-[0_14px_30px_-16px_rgba(53,49,47,0.24)] sm:-mt-12 sm:mr-3">
              <div className="flex items-center gap-1.5 border-b border-[#EAE1D9] bg-[#F4EEE8]/90 px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-[#EBC1B2]" aria-hidden="true" />
                <span className="h-2 w-2 rounded-full bg-[#C98773]/70" aria-hidden="true" />
                <span className="truncate text-[10px] font-medium text-[#6E6661]">
                  concept-salon.mikodigital.studio
                </span>
              </div>
              <div className="grid grid-cols-5 items-center gap-3 p-3">
                <div className="col-span-2 aspect-square overflow-hidden rounded-lg bg-[#F4EEE8]">
                  <img
                    src="/src/assets/images/project_beauty_salon_1796531038612.jpg"
                    alt="Botanical beauty salon concept thumbnail"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="col-span-3 min-w-0">
                  <p className="text-[11px] font-medium text-[#B5735F]">
                    Beauty &amp; Salon
                  </p>
                  <p className="font-display truncate text-sm font-semibold text-[#35312F]">
                    Botanical Spa UI
                  </p>
                  <div className="mt-2 flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F6DDD3]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#EBC1B2]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#C98773]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#35312F]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
