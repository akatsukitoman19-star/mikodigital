import { AGENCY_INFO, NAV_LINKS, SERVICES } from '../data/agencyData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#EAE1D9] bg-[#F4EEE8]/75 text-[#35312F]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="font-display text-2xl font-semibold tracking-tight text-[#35312F]">
              {AGENCY_INFO.name}
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#6E6661]">
              {AGENCY_INFO.tagline}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6661]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-[#35312F]/85 transition-colors hover:text-[#B5735F]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6661]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[#35312F]/85 transition-colors hover:text-[#B5735F]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6661]">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <span className="block text-xs text-[#6E6661]">Phone / WhatsApp</span>
                <a
                  href={AGENCY_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#35312F] transition-colors hover:text-[#B5735F] tabular-nums"
                >
                  {AGENCY_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="block text-xs text-[#6E6661]">Email</span>
                <a
                  href={AGENCY_INFO.emailHref}
                  className="break-all font-medium text-[#35312F] transition-colors hover:text-[#B5735F]"
                >
                  {AGENCY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#EAE1D9] pt-6 text-xs text-[#6E6661] sm:flex-row sm:items-center">
          <p className="tabular-nums">
            &copy; {currentYear} {AGENCY_INFO.name}. All rights reserved.
          </p>
          <p>Creative Web Development Agency</p>
        </div>
      </div>
    </footer>
  );
}
