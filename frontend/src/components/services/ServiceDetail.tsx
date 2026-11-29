import { Check } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import GoldButton from "@/components/ui/GoldButton";
import type { Service } from "@/lib/services";

export default function ServiceDetail({ service }: { service: Service }) {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 md:px-[60px] lg:grid-cols-[1.15fr_1fr] lg:gap-24">
        <div>
          <Eyebrow>Support that makes a difference</Eyebrow>
          <h2 className="mt-8 text-4xl font-bold leading-[1.15] tracking-tight text-[#0B1F3A] md:text-6xl">
            {service.heading}
          </h2>
          <p className="mt-10 max-w-[800px] text-xl leading-9 text-[#5b6676]">{service.intro}</p>
          <div className="mt-10">
            <GoldButton href="/contact">Discuss your requirements</GoldButton>
          </div>
        </div>

        <div className="border-l-[3px] border-[#1BB5A6] pl-8 md:pl-12">
          <h3 className="text-3xl font-bold text-[#0B1F3A]">What we can support</h3>
          <ul className="mt-8">
            {service.support.map((item) => (
              <li key={item} className="flex items-center gap-5 border-b border-slate-200 py-6 text-lg text-[#0B1F3A]">
                <Check className="h-6 w-6 shrink-0 text-[#1BB5A6]" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base leading-7 text-[#5b6676]">
            Scope, coverage and service expectations are tailored and agreed with you before delivery begins.
          </p>
        </div>
      </div>
    </section>
  );
}