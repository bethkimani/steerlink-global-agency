import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Handshake, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Footer } from "@/components/Footer";
import { TopBarAndHeader } from "@/components/TopBarAndHeader";

const VALUES = [
  {
    title: "Integrity",
    description:
      "We communicate honestly and take ownership of our commitments.",
  },
  {
    title: "People",
    description:
      "We respect individuality, nurture potential and treat people with care.",
  },
  {
    title: "Excellence",
    description:
      "We pay attention to the details and keep improving how we work.",
  },
  {
    title: "Partnership",
    description:
      "We listen, collaborate and stay focused on shared outcomes.",
  },
];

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

function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="flex items-center gap-4">
      <span className="h-0.5 w-9 bg-brand-amber" />
      <p
        className={`text-xs font-bold uppercase tracking-wider ${
          light ? "text-teal-400" : "text-brand-teal"
        }`}
      >
        {children}
      </p>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <TopBarAndHeader />

      <main>
        {/* 1. HERO */}
        <section className="relative isolate min-h-[420px] overflow-hidden bg-brand-navy text-white sm:min-h-[500px] lg:min-h-[570px]">
          <Image
            src="/about-hero.jpg.jpg"
            alt="Steerlink team members collaborating in a Nairobi office"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-center"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-navy/95 via-brand-navy/80 to-brand-navy/30" />

          <div className="mx-auto flex max-w-7xl flex-col justify-center gap-5 px-4 py-12 sm:gap-6 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <Eyebrow light>ABOUT STEERLINK</Eyebrow>
            <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
              Human connections. Global possibilities.
            </h1>
            <p className="max-w-2xl text-base text-slate-200 sm:text-lg">
              A Kenya-based partner bringing together customer experience,
              operational support and exceptional talent.
            </p>
          </div>
        </section>

        {/* 2. WHO WE ARE */}
        <section
          id="who-we-are"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <Eyebrow>WHO WE ARE</Eyebrow>
              <h2 className="text-3xl font-extrabold leading-tight text-brand-navy sm:text-4xl md:text-5xl">
                Driven by people.
                <br className="hidden md:block" />
                {" "}Focused on your business.
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                STEERLINK GLOBAL AGENCY LTD is a Kenya-based international
                Business Process Outsourcing, Customer Experience, Contact
                Centre and Recruitment &amp; Workforce Solutions company.
              </p>
              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                From Nairobi, our approach is built around a simple belief:
                better business starts with the right people and a clear
                understanding of what matters to you. We work with
                organisations seeking dependable, flexible support across
                international markets.
              </p>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm sm:aspect-auto sm:h-[520px] lg:h-[600px]">
              <Image
                src="/about-who-we-are.jpg.jpg"
                alt="Business professionals shaking hands with the Nairobi skyline behind them"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* 3. MISSION & VISION */}
        <section className="bg-slate-50 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-2 md:gap-14">
            <div className="space-y-5 sm:space-y-6">
              <Eyebrow>OUR MISSION</Eyebrow>
              <h2 className="text-3xl font-extrabold leading-tight text-brand-navy sm:text-4xl md:text-5xl">
                Support businesses.
                <br className="hidden md:block" />
                {" "}Empower people.
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                To help organisations deliver thoughtful customer experiences
                and effective operations through people-focused outsourcing and
                workforce solutions.
              </p>
            </div>

            <div className="space-y-5 sm:space-y-6">
              <Eyebrow>OUR VISION</Eyebrow>
              <h2 className="text-3xl font-extrabold leading-tight text-brand-navy sm:text-4xl md:text-5xl">
                A connected future.
                <br className="hidden md:block" />
                {" "}Shared possibilities.
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                To be a trusted bridge between Kenyan talent and global
                business opportunities, creating meaningful partnerships and
                sustainable growth.
              </p>
            </div>
          </div>
        </section>

        {/* 4. VALUES */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          <div className="space-y-6">
            <Eyebrow>WHAT WE STAND FOR</Eyebrow>
            <h2 className="text-3xl font-extrabold leading-tight text-brand-navy sm:text-4xl md:text-5xl">
              Our values guide every connection.
            </h2>
          </div>

          <div className="mt-8 grid gap-8 sm:mt-12 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
            {VALUES.map((value) => (
              <div key={value.title} className="space-y-3">
                <h3 className="text-2xl font-bold text-brand-navy">
                  {value.title}
                </h3>
                <p className="text-base leading-relaxed text-slate-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. WHY STEERLINK */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid gap-8 sm:gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <Eyebrow>WHY STEERLINK</Eyebrow>
              <h2 className="text-3xl font-extrabold leading-tight text-brand-navy sm:text-4xl md:text-5xl">
                A partner invested
                <br className="hidden md:block" />
                {" "}in your <span className="text-brand-teal">success.</span>
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
                We bring together people, processes and purpose to help your
                business deliver more — without losing the human touch.
              </p>
              <Link
                href="#who-we-are"
                className="inline-flex items-center gap-2 pt-2 text-base font-semibold text-brand-navy hover:text-brand-teal"
              >
                Get to know Steerlink
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
              {WHY_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="space-y-3">
                    <Icon
                      className="h-8 w-8 text-brand-teal"
                      strokeWidth={1.5}
                    />
                    <h3 className="text-xl font-bold text-brand-navy">
                      {item.title}
                    </h3>
                    <p className="text-base leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. CTA BANNER */}
        <section className="bg-[#173a5e] px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8 lg:py-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-5">
              <Eyebrow light>YOUR NEXT CHAPTER STARTS HERE</Eyebrow>
              <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
                Better business begins
                <br className="hidden md:block" />
                {" "}with a conversation.
              </h2>
              <p className="text-base text-slate-200">
                Let&rsquo;s find the right people, processes and support for
                your goals.
              </p>
            </div>

            <Link
              href="/#request-proposal"
              className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-3 self-start rounded-md bg-brand-amber px-5 py-4 text-base font-semibold text-white transition hover:opacity-95 sm:w-auto sm:px-7 md:self-center"
            >
              Request a Proposal
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}