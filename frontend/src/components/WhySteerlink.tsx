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
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-[1400px] items-start gap-14 px-6 md:px-[60px] lg:grid-cols-2 lg:gap-20">
        {/* Left column */}
        <div>
          <div className="flex items-center gap-4">
            <span className="h-[2px] w-9 bg-brand-amber" />
            <p className="text-sm font-bold uppercase tracking-wide text-brand-teal">
              Why Steerlink
            </p>
          </div>

          <h2 className="mt-8 text-5xl font-bold leading-[1.1] tracking-tight text-brand-navy md:text-6xl">
            A partner invested
            <br />
            in your <span className="text-brand-teal">success.</span>
          </h2>

          <p className="mt-10 max-w-[560px] text-xl leading-9 text-slate-500">
            We bring together people, processes and purpose to help your
            business deliver more — without losing the human touch.
          </p>

          <Link
            href="/about"
            className="mt-12 inline-flex items-center gap-3 text-xl font-semibold text-brand-navy transition hover:text-brand-teal"
          >
            Get to know Steerlink
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        {/* Right column: 2x2 grid */}
        <div className="grid gap-x-12 gap-y-14 pt-2 sm:grid-cols-2">
          {WHY_ITEMS.map(({ icon: Icon, title, description }) => (
            <div key={title}>
              <Icon className="h-8 w-8 text-brand-teal" strokeWidth={1.5} />
              <h3 className="mt-6 text-2xl font-bold text-brand-navy">
                {title}
              </h3>
              <p className="mt-4 text-lg leading-8 text-slate-500">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}