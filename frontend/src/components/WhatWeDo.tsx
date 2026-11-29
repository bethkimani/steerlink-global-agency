import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Globe,
  Headset,
  Monitor,
  Users,
  Workflow,
} from "lucide-react";

const SERVICES_LIST = [
  {
    num: "01",
    icon: Headset,
    title: "Customer Experience & Contact Centre",
    description:
      "Every conversation is an opportunity to build trust. Make yours count.",
    href: "/services/customer-experience",
  },
  {
    num: "02",
    icon: Workflow,
    title: "Business Process Outsourcing",
    description: "Simplify your operations. Give your business room to grow.",
    href: "/#request-proposal",
  },
  {
    num: "03",
    icon: Globe,
    title: "Multilingual Customer Support",
    description: "Speak your customers’ language. Connect beyond borders.",
    href: "/#request-proposal",
  },
  {
    num: "04",
    icon: Monitor,
    title: "Technical Support & Helpdesk",
    description: "Practical answers. Faster resolutions. Happier customers.",
    href: "/#request-proposal",
  },
  {
    num: "05",
    icon: CalendarDays,
    title: "Virtual Assistant Services",
    description: "The right support behind your next big move.",
    href: "/#request-proposal",
  },
  {
    num: "06",
    icon: Users,
    title: "Recruitment & Workforce Solutions",
    description: "Exceptional people. A stronger future for your business.",
    href: "/#request-proposal",
  },
];

export function WhatWeDo() {
  return (
    <section id="services" className="bg-[#F4F7FB] py-12 sm:py-16 md:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-[60px]">
        {/* Header */}
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-[2px] w-9 bg-brand-amber" />
              <p className="text-sm font-bold uppercase tracking-wide text-brand-teal">
                What we do
              </p>
            </div>
            <h2 className="mt-6 text-3xl font-bold leading-[1.1] tracking-tight text-brand-navy sm:mt-8 sm:text-4xl md:text-5xl lg:text-6xl">
              Your ambitions.
              <br className="hidden md:block" />
              {" "}Our expertise.
            </h2>
          </div>

          <div className="lg:max-w-[560px] lg:justify-self-end lg:pt-10">
            <p className="text-base leading-7 text-slate-500 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
              Connected solutions that strengthen your operations, elevate
              customer experiences and unlock the potential of your people.
            </p>
            <Link
              href="/#services"
              className="mt-6 inline-flex min-h-11 items-center gap-3 text-base font-medium text-brand-navy transition hover:text-brand-teal sm:mt-8 sm:text-lg"
            >
              View all services
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-5 sm:mt-12 sm:gap-8 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {SERVICES_LIST.map(({ num, icon: Icon, title, description, href }) => (
            <Link
              key={num}
              href={href}
              className="group flex min-w-0 flex-col rounded-md border border-slate-200 bg-white p-6 transition hover:border-brand-teal hover:shadow-lg sm:p-8 lg:p-10"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-[72px] w-[72px] items-center justify-center rounded-md bg-teal-50 text-brand-teal">
                  <Icon className="h-8 w-8" strokeWidth={1.5} />
                </span>
                <span className="text-3xl font-light text-slate-200">{num}</span>
              </div>

              <h3 className="mt-8 text-2xl font-bold leading-tight text-brand-navy sm:mt-10 sm:text-3xl">
                {title}
              </h3>
              <p className="mt-4 text-base leading-7 text-slate-500 sm:mt-5 sm:text-lg sm:leading-8">
                {description}
              </p>

              <span className="mt-auto inline-flex min-h-11 items-center gap-3 pt-8 text-base font-semibold text-brand-navy transition group-hover:text-brand-teal sm:pt-10">
                Explore service
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}