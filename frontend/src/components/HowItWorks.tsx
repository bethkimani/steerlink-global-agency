import Link from "next/link";

const HOW_IT_WORKS_STEPS = [
  {
    num: "01",
    title: "Discovery",
    description:
      "We listen first. Together, we understand your goals, customer needs and operational challenges.",
  },
  {
    num: "02",
    title: "Solution design",
    description:
      "We shape a service model around your workflows, coverage needs and agreed measures of success.",
  },
  {
    num: "03",
    title: "Recruitment & training",
    description:
      "We select and prepare the right people to work with your tools, processes and brand voice.",
  },
  {
    num: "04",
    title: "Launch",
    description:
      "We coordinate a considered transition, establish communication channels and begin delivery.",
  },
  {
    num: "05",
    title: "Continuous improvement",
    description:
      "We review service quality, share insights and refine the solution as your business evolves.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="space-y-3">
          <p className="text-sm font-bold uppercase tracking-wider text-brand-teal">
            — HOW IT WORKS
          </p>
          <h2 className="text-3xl font-extrabold text-brand-navy sm:text-4xl md:text-5xl">
            A clear path to a stronger partnership.
          </h2>
        </div>
        <Link
          href="/about"
          className="inline-flex min-h-11 items-center text-base font-bold text-brand-navy hover:text-brand-teal sm:text-lg"
        >
          Our approach →
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
        {HOW_IT_WORKS_STEPS.map((step) => (
          <div
            key={step.num}
            className="space-y-3 border-t-2 border-brand-teal pt-6"
          >
            <p className="text-4xl font-extrabold text-brand-teal">
              {step.num}
            </p>
            <h3 className="text-xl font-bold text-brand-navy">
              {step.title}
            </h3>
            <p className="text-base leading-7 text-slate-600">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}