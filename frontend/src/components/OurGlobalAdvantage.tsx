import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Globe } from "lucide-react";

const POINTS = [
  "A people-first approach to service delivery",
  "Solutions aligned with your market and workflows",
  "Flexible support for growing businesses",
];

export function OurGlobalAdvantage() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 md:px-[60px] lg:grid-cols-2 lg:gap-20">
        {/* Image card */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md lg:aspect-auto lg:h-[630px]">
          <Image
            src="/nairobi-team-collab.jpg.jpg"
            alt="Kenyan customer experience team collaborating in Nairobi"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-[38px] bottom-[38px] flex items-center gap-6 bg-[#071E3D] px-9 py-8 text-white">
            <Globe
              className="h-9 w-9 shrink-0 text-brand-amber"
              strokeWidth={1.5}
            />
            <div>
              <p className="text-xl font-normal">Local expertise.</p>
              <p className="mt-1 text-xl font-bold">International perspective.</p>
            </div>
          </div>
        </div>

        {/* Text column */}
        <div>
          <div className="flex items-center gap-4">
            <span className="h-[2px] w-9 bg-brand-amber" />
            <p className="text-sm font-bold uppercase tracking-wide text-brand-teal">
              Our global advantage
            </p>
          </div>

          <h2 className="mt-8 text-5xl font-bold leading-[1.1] tracking-tight text-brand-navy md:text-6xl">
            Rooted in Kenya.
            <br />
            Ready for the <span className="text-brand-teal">world.</span>
          </h2>

          <p className="mt-10 max-w-[720px] text-xl leading-9 text-slate-500">
            People make the difference. From Nairobi, we connect international
            businesses with dedicated talent and a partnership mindset.
          </p>

          <ul className="mt-10 space-y-5">
            {POINTS.map((point) => (
              <li
                key={point}
                className="flex items-center gap-5 text-lg text-brand-navy"
              >
                <Check
                  className="h-6 w-6 shrink-0 text-brand-teal"
                  strokeWidth={1.75}
                />
                {point}
              </li>
            ))}
          </ul>

          <Link
            href="/about"
            className="mt-12 inline-flex items-center gap-4 rounded-sm bg-brand-teal px-12 py-5 text-xl font-medium text-brand-navy transition hover:opacity-95"
          >
            Discover the Steerlink advantage
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}