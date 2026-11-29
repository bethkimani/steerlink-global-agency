import Link from "next/link";

const WHY_ITEMS = [
  {
    title: "People-first expertise",
    description:
      "Thoughtfully selected teams who care about your customers and your business.",
  },
  {
    title: "Quality at every step",
    description:
      "Clear processes, dedicated supervision and a commitment to getting the details right.",
  },
  {
    title: "Built around your business",
    description:
      "Flexible solutions designed for your goals, workflows and evolving needs.",
  },
  {
    title: "A genuine partnership",
    description:
      "Open communication, shared priorities and a team that feels like your own.",
  },
];

export function WhySteerlink() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-teal">
            — WHY STEERLINK
          </p>
          <h2 className="text-3xl font-extrabold leading-tight text-brand-navy sm:text-4xl">
            A partner invested in{" "}
            <span className="text-brand-teal">your success.</span>
          </h2>
          <p className="text-sm text-slate-600 sm:text-base">
            We bring together people, processes and purpose to help your business
            deliver more — without losing the human touch.
          </p>
          <div className="pt-2">
            <Link
              href="/about"
              className="text-sm font-bold text-brand-navy hover:text-brand-teal"
            >
              Get to know Steerlink →
            </Link>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
          {WHY_ITEMS.map((item) => (
            <div key={item.title} className="space-y-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-teal-50 text-sm font-bold text-brand-teal">
                ✓
              </div>
              <h3 className="text-lg font-bold text-brand-navy">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}