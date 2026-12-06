import {
  Sparkles,
  MonitorSmartphone,
  HeartHandshake,
  MessageSquare,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS, type BenefitItem } from '../data/agencyData';

const BENEFIT_ICONS: Record<BenefitItem['iconName'], typeof Sparkles> = {
  sparkles: Sparkles,
  monitorSmartphone: MonitorSmartphone,
  heartHandshake: HeartHandshake,
  messageSquare: MessageSquare,
};

export default function WhyChooseUs() {
  return (
    <section className="border-t border-[#EAE1D9] bg-[#FFFEFC] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#B5735F]">Our Approach</p>
          <h2 className="font-display headline-balance mt-2 text-3xl font-semibold tracking-tight text-[#35312F] sm:text-4xl">
            Why Choose Miko Digital?
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = BENEFIT_ICONS[item.iconName];
            return (
              <div
                key={item.id}
                className="rounded-xl border border-[#EAE1D9] bg-[#F4EEE8]/45 p-6 transition-colors duration-200 hover:border-[#EBC1B2] hover:bg-[#F6DDD3]/35"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F6DDD3] text-[#35312F]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#35312F]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6E6661]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
