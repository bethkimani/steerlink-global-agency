import { Check } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import GoldButton from "@/components/ui/GoldButton";
import type { Service } from "@/lib/services";

export default function ServiceDetail({ service }: { service: Service }) {
  return (
    <section className="bg-white py-12 sm:py-16 md:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 sm:gap-16 sm:px-6 md:px-[60px] md:grid-cols-2 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
        <div>
          <Eyebrow>Support that makes a difference</Eyebrow>
          <h2 className="mt-6 text-3xl font-bold leading-[1.15] tracking-tight text-[#0B1F3A] sm:mt-8 sm:text-4xl md:text-5xl lg:text-6xl">
            {service.heading}
          </h2>
          <p className="mt-6 max-w-[800px] text-base leading-7 text-[#5b6676] sm:mt-8 sm:text-lg sm:leading-8 md:mt-10 md:text-xl md:leading-9">{service.intro}</p>
          <div className="mt-8 sm:mt-10">
            <GoldButton href="/contact">Discuss your requirements</GoldButton>
          </div>
        </div>

        <div className="border-l-[3px] border-[#1BB5A6] pl-5 sm:pl-8 md:pl-12">
          <h3 className="text-2xl font-bold text-[#0B1F3A] sm:text-3xl">What we can support</h3>
          <ul className="mt-8">
            {service.support.map((item) => (
              <li key={item} className="flex items-start gap-4 border-b border-slate-200 py-5 text-base leading-7 text-[#0B1F3A] sm:items-center sm:gap-5 sm:py-6 sm:text-lg sm:leading-8">
                <Check className="mt-1 h-6 w-6 shrink-0 text-[#1BB5A6] sm:mt-0" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 break-words text-sm leading-6 text-[#5b6676] sm:text-base sm:leading-7">
            Scope, coverage and service expectations are tailored and agreed with you before delivery begins.
          </p>
        </div>
      </div>
    </section>
  );
}