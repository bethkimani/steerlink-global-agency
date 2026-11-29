import Link from "next/link";
import {
  ArrowRight,
  Building2,
  HeartPulse,
  ShieldCheck,
  ShoppingBag,
  Wifi,
} from "lucide-react";

const INDUSTRIES_LIST = [
  { icon: Building2, title: "Financial Services" },
  { icon: ShieldCheck, title: "Insurance" },
  { icon: ShoppingBag, title: "E-commerce & Retail" },
  { icon: HeartPulse, title: "Healthcare Administration" },
  { icon: Wifi, title: "Telecommunications" },
];

export function IndustriesWeServe() {
  return (
    <section id="industries" className="bg-[#071C36] py-12 text-white sm:py-16 md:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-[60px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-[2px] w-9 bg-brand-amber" />
              <p className="text-sm font-bold uppercase tracking-wide text-brand-teal">
                Industries we serve
              </p>
            </div>
            <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight sm:mt-8 sm:text-4xl md:text-5xl lg:text-6xl">
              Different industries.
              <br className="hidden md:block" />
              {" "}One commitment to excellence.
            </h2>
          </div>

          <Link
            href="/#request-proposal"
            className="inline-flex min-h-11 items-center gap-3 text-base font-medium text-white transition hover:text-brand-amber sm:text-lg md:mr-6 md:pb-3 md:text-xl"
          >
            Explore industries
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        {/* Industries row */}
        <div className="mt-10 grid gap-x-8 gap-y-10 sm:mt-12 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12 lg:grid-cols-3 xl:mt-16 xl:grid-cols-5">
          {INDUSTRIES_LIST.map(({ icon: Icon, title }) => (
            <div key={title} className="min-w-0 border-t border-white/20 pt-6 sm:pt-8 lg:pt-10">
              <Icon className="h-9 w-9 text-brand-teal" strokeWidth={1.5} />
              <h3 className="mt-5 text-lg font-bold text-white sm:mt-8 sm:text-xl lg:mt-10">{title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}