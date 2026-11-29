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
    <section id="industries" className="bg-[#071C36] py-20 text-white md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-[60px]">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-[2px] w-9 bg-brand-amber" />
              <p className="text-sm font-bold uppercase tracking-wide text-brand-teal">
                Industries we serve
              </p>
            </div>
            <h2 className="mt-8 text-5xl font-bold leading-[1.1] tracking-tight md:text-6xl">
              Different industries.
              <br />
              One commitment to excellence.
            </h2>
          </div>

          <Link
            href="/#request-proposal"
            className="inline-flex items-center gap-3 pb-3 text-xl font-medium text-white transition hover:text-brand-amber md:mr-6"
          >
            Explore industries
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        {/* Industries row */}
        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
          {INDUSTRIES_LIST.map(({ icon: Icon, title }) => (
            <div key={title} className="border-t border-white/20 pt-10">
              <Icon className="h-9 w-9 text-brand-teal" strokeWidth={1.5} />
              <h3 className="mt-10 text-xl font-bold text-white">{title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}