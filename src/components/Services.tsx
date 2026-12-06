import {
  Briefcase,
  ShoppingBag,
  Layout,
  PenTool,
  UserCheck,
  RefreshCw,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/agencyData';

const ICON_MAP: Record<ServiceItem['iconName'], typeof Briefcase> = {
  briefcase: Briefcase,
  shoppingBag: ShoppingBag,
  layout: Layout,
  penTool: PenTool,
  userCheck: UserCheck,
  refreshCw: RefreshCw,
};

export default function Services() {
  return (
    <section id="services" className="border-t border-[#EAE1D9] bg-[#F4EEE8]/55 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#B5735F]">Services</p>
          <h2 className="font-display headline-balance mt-2 text-3xl font-semibold tracking-tight text-[#35312F] sm:text-4xl">
            What We Create
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-xl border border-[#EAE1D9] bg-[#FFFEFC] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EBC1B2]"
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#F6DDD3] text-[#35312F] transition-colors duration-200 group-hover:bg-[#EBC1B2]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[#35312F]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6E6661]">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
