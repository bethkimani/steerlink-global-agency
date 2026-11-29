import Link from "next/link";

const SERVICES_LIST = [
  {
    num: "01",
    title: "Customer Experience & Contact Centre",
    description:
      "Every conversation is an opportunity to build trust. Make yours count.",
  },
  {
    num: "02",
    title: "Business Process Outsourcing",
    description: "Simplify your operations. Give your business room to grow.",
  },
  {
    num: "03",
    title: "Multilingual Customer Support",
    description: "Speak your customers' language. Connect beyond borders.",
  },
  {
    num: "04",
    title: "Technical Support & Helpdesk",
    description: "Practical answers. Faster resolutions. Happier customers.",
  },
  {
    num: "05",
    title: "Virtual Assistant Services",
    description: "The right support behind your next big move.",
  },
  {
    num: "06",
    title: "Recruitment & Workforce Solutions",
    description: "Exceptional people. A stronger future for your business.",
  },
];

export function WhatWeDo() {
  return (
    <section
      id="services"
      className="border-y border-slate-200 bg-slate-50 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-teal">
              — WHAT WE DO
            </p>
            <h2 className="text-3xl font-extrabold text-brand-navy sm:text-4xl">
              Your ambitions. Our expertise.
            </h2>
          </div>
          <div className="max-w-md space-y-2">
            <p className="text-sm text-slate-600">
              Connected solutions that strengthen your operations, elevate
              customer experiences and unlock the potential of your people.
            </p>
            <Link
              href="#services"
              className="inline-block text-sm font-bold text-brand-navy hover:text-brand-teal"
            >
              View all services →
            </Link>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service) => (
            <article
              key={service.num}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-sm font-bold text-brand-teal">
                    {service.num}
                  </span>
                  <span className="text-2xl font-extrabold text-slate-200">
                    {service.num}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-brand-navy">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {service.description}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="#request-proposal"
                  className="text-sm font-semibold text-brand-navy hover:text-brand-teal"
                >
                  Explore service →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}