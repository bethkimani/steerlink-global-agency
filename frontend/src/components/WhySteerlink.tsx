import Link from "next/link";
import { ArrowRight, Handshake, ShieldCheck, Sparkles, Users } from "lucide-react";

const WHY_ITEMS = [
  {
    icon: Users,
    title: "People-first expertise",
    description:
      "Thoughtfully selected teams who care about your customers and your business.",
  },
  {
    icon: ShieldCheck,
    title: "Quality at every step",
    description:
      "Clear processes, dedicated supervision and a commitment to getting the details right.",
  },
  {
    icon: Sparkles,
    title: "Built around your business",
    description:
      "Flexible solutions designed for your goals, workflows and evolving needs.",
  },
  {
    icon: Handshake,
    title: "A genuine partnership",
    description:
      "Open communication, shared priorities and a team that feels like your own.",
  },
];

export function WhySteerlink() {
  return (
    <section className="bg-white py-12 sm:py-16 md:py-28">
      <div className="mx-auto grid max-w-[1400px] items-start gap-10 px-4 sm:gap-14 sm:px-6 md:px-[60px] lg:grid-cols-2 lg:gap-20">
        {/* Left column */}
        <div>
          <div className="flex items-center gap-4">
            <span className="h-[2px] w-9 bg-brand-amber" />
            <p className="text-sm font-bold uppercase tracking-wide text-brand-teal">
              Why Steerlink
            </p>
          </div>

          <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-brand-navy sm:mt-8 sm:text-4xl md:text-5xl lg:text-6xl">
            A partner invested
            <br className="hidden md:block" />
            {" "}in your <span className="text-brand-teal">success.</span>
          </h2>

          <p className="mt-6 max-w-[560px] text-base leading-7 text-slate-500 sm:mt-8 sm:text-lg sm:leading-8 md:mt-10 md:text-xl md:leading-9">
            We bring together people, processes and purpose to help your
            business deliver more — without losing the human touch.
          </p>

          <Link
            href="/about"
            className="mt-8 inline-flex min-h-11 items-center gap-3 text-base font-semibold text-brand-navy transition hover:text-brand-teal sm:mt-12 sm:text-lg md:text-xl"
          >
            Get to know Steerlink
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        {/* Right column: 2x2 grid */}
        <div className="grid gap-x-8 gap-y-10 pt-2 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-14">
          {WHY_ITEMS.map(({ icon: Icon, title, description }) => (
            <div key={title}>
              <Icon className="h-8 w-8 text-brand-teal" strokeWidth={1.5} />
              <h3 className="mt-4 text-xl font-bold text-brand-navy sm:mt-6 sm:text-2xl">
                {title}
              </h3>
              <p className="mt-3 text-base leading-7 text-slate-500 sm:mt-4 sm:text-lg sm:leading-8">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}