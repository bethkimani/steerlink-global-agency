import Link from "next/link";

const INDUSTRIES_LIST = [
  "Financial Services",
  "Insurance",
  "E-commerce & Retail",
  "Healthcare Administration",
  "Telecommunications",
];

export function IndustriesWeServe() {
  return (
    <section
      id="industries"
      className="bg-brand-navy px-4 py-16 text-white sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-400">
              — INDUSTRIES WE SERVE
            </p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Different industries. One commitment to excellence.
            </h2>
          </div>
          <Link
            href="#request-proposal"
            className="text-sm font-semibold text-white hover:text-amber-400"
          >
            Explore industries →
          </Link>
        </div>

        <div className="grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-5">
          {INDUSTRIES_LIST.map((industry) => (
            <div key={industry} className="space-y-3">
              <div className="h-8 w-8 rounded bg-white/10" />
              <h3 className="text-base font-bold text-white">{industry}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}