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
    <section className="bg-white py-12 sm:py-16 md:py-28">
      <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-4 sm:gap-12 sm:px-6 md:px-[60px] lg:grid-cols-2 lg:gap-20">
        {/* Image card */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md lg:aspect-auto lg:h-[630px]">
          <Image
            src="/nairobi-team-collab.jpg.jpg"
            alt="Kenyan customer experience team collaborating in Nairobi"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 bg-[#071E3D] px-4 py-4 text-white sm:inset-x-[38px] sm:bottom-[38px] sm:gap-6 sm:px-9 sm:py-8">
            <Globe
              className="h-7 w-7 shrink-0 text-brand-amber sm:h-9 sm:w-9"
              strokeWidth={1.5}
            />
            <div>
              <p className="text-base font-normal sm:text-xl">Local expertise.</p>
              <p className="mt-1 text-base font-bold sm:text-xl">International perspective.</p>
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

          <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-brand-navy sm:mt-8 sm:text-4xl md:text-5xl lg:text-6xl">
            Rooted in Kenya.
            <br className="hidden md:block" />
            {" "}Ready for the <span className="text-brand-teal">world.</span>
          </h2>

          <p className="mt-6 max-w-[720px] text-base leading-7 text-slate-500 sm:mt-8 sm:text-lg sm:leading-8 md:mt-10 md:text-xl md:leading-9">
            People make the difference. From Nairobi, we connect international
            businesses with dedicated talent and a partnership mindset.
          </p>

          <ul className="mt-8 space-y-4 sm:mt-10 sm:space-y-5">
            {POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-4 text-base leading-7 text-brand-navy sm:items-center sm:gap-5 sm:text-lg"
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
            className="mt-8 inline-flex min-h-11 w-full items-center justify-center gap-3 rounded-sm bg-brand-teal px-5 py-4 text-base font-medium text-brand-navy transition hover:opacity-95 sm:mt-12 sm:w-auto sm:gap-4 sm:px-12 sm:py-5 sm:text-xl"
          >
            Discover the Steerlink advantage
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}