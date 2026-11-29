import Link from "next/link";
import Image from "next/image";

export function OurGlobalAdvantage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-xl border border-slate-200">
          <Image
            src="/nairobi-team-collab.jpg.jpg"
            alt="Kenyan customer experience team collaborating in Nairobi"
            width={1200}
            height={800}
            className="h-80 w-full object-cover sm:h-96"
          />
          <div className="bg-brand-navy px-5 py-4 text-white">
            <p className="text-sm font-bold">Local expertise.</p>
            <p className="text-xs text-slate-300">International perspective.</p>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-teal">
            — OUR GLOBAL ADVANTAGE
          </p>
          <h2 className="text-3xl font-extrabold leading-tight text-brand-navy sm:text-4xl">
            Rooted in Kenya. Ready for the{" "}
            <span className="text-brand-teal">world.</span>
          </h2>
          <p className="text-sm text-slate-600 sm:text-base">
            People make the difference. From Nairobi, we connect international
            businesses with dedicated talent and a partnership mindset.
          </p>
          <ul className="space-y-2 text-sm font-medium text-slate-700">
            <li>✓ A people-first approach to service delivery</li>
            <li>✓ Solutions aligned with your market and workflows</li>
            <li>✓ Flexible support for growing businesses</li>
          </ul>
          <div className="pt-2">
            <Link
              href="/about"
              className="inline-block rounded-md bg-brand-teal px-5 py-3 text-sm font-semibold text-white hover:opacity-95"
            >
              Discover the Steerlink advantage →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}