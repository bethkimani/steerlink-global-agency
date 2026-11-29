const MARKETS_LIST = [
  "UNITED KINGDOM",
  "UNITED STATES",
  "CANADA",
  "AUSTRALIA",
  "FRANCE",
  "BELGIUM",
  "SWITZERLAND",
  "LUXEMBOURG",
  "English speaking countries",
];

export function MarketCountriesSection() {
  return (
    <section
      aria-label="Global markets"
      className="border-b border-slate-200 bg-slate-50 px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="shrink-0">
          <p className="text-sm font-bold text-brand-navy">From Nairobi.</p>
          <p className="text-sm font-bold text-brand-teal">To your world.</p>
        </div>

        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="animate-markets-rtl items-center gap-6">
            {[...MARKETS_LIST, ...MARKETS_LIST].map((market, idx) => (
              <span
                key={`${market}-${idx}`}
                className="whitespace-nowrap text-xs font-bold tracking-wider text-slate-700"
              >
                {market}
                <span className="ml-6 text-slate-300">|</span>
              </span>
            ))}
          </div>
        </div>

        <p className="shrink-0 text-xs font-semibold text-slate-600">
          A globally minded, bilingual partner.
        </p>
      </div>
    </section>
  );
}