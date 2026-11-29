import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TopBarAndHeader } from "@/components/TopBarAndHeader";
import { Footer } from "@/components/Footer";
import PageHero from "@/components/ui/PageHero";
import Eyebrow from "@/components/ui/Eyebrow";
import NextChapterCTA from "@/components/services/NextChapterCTA";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Our Services | Steerlink Global Agency",
  description:
    "From the first customer conversation to the people behind your operations, discover support built around your business.",
};

const steps = [
  { title: "Discovery", text: "We listen first. Together, we understand your goals, customer needs and operational challenges." },
  { title: "Solution design", text: "We shape a service model around your workflows, coverage needs and agreed measures of success." },
  { title: "Recruitment & training", text: "We select and prepare the right people to work with your tools, processes and brand voice." },
  { title: "Launch", text: "We coordinate a considered transition, establish communication channels and begin delivery." },
  { title: "Continuous improvement", text: "We review service quality, share insights and refine the solution as your business evolves." },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <TopBarAndHeader />

      <PageHero
        title="Connected expertise. Meaningful outcomes."
        subtitle="From the first customer conversation to the people behind your operations, discover support built around your business."
        image="/services-hero.jpg.jpg"
      />

      {/* Service cards */}
      <section className="bg-[#F4F7FB] py-24 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 md:px-[60px]">
          <Eyebrow>Solutions that work together</Eyebrow>
          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <h2 className="text-5xl font-bold leading-[1.15] tracking-tight text-[#0B1F3A] md:text-6xl">
              The right support.<br />Where you need it.
            </h2>
            <p className="max-w-[540px] text-xl leading-9 text-[#5b6676]">
              Choose a focused service or bring several together. Every engagement begins with your goals, processes and expectations.
            </p>
          </div>

          <ul className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex h-full flex-col rounded-md border border-slate-200 bg-white p-10 transition hover:border-[#1BB5A6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1BB5A6]"
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex h-[72px] w-[72px] items-center justify-center rounded-md bg-[#d9f2ef] text-[#1BB5A6]">
                        <Icon className="h-8 w-8" aria-hidden />
                      </span>
                      <span className="text-4xl font-light text-slate-300">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-8 text-3xl font-bold leading-tight text-[#0B1F3A]">{s.title}</h3>
                    <p className="mt-4 flex-1 text-lg leading-8 text-[#5b6676]">{s.tagline}</p>
                    <span className="mt-10 inline-flex items-center gap-3 font-semibold text-[#0B1F3A]">
                      Explore service
                      <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" aria-hidden />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-[60px]">
          <Eyebrow>How it works</Eyebrow>
          <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <h2 className="max-w-[680px] text-5xl font-bold leading-[1.15] tracking-tight text-[#0B1F3A] md:text-6xl">
              A clear path to a stronger partnership.
            </h2>
            <Link href="/#how-it-works" className="inline-flex items-center gap-3 text-xl font-medium text-[#0B1F3A] hover:text-[#1BB5A6]">
              Our approach <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          </div>

          <ol className="mt-20 grid gap-12 md:grid-cols-2 lg:grid-cols-5 lg:gap-10">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="text-5xl font-semibold text-[#1BB5A6]">{String(i + 1).padStart(2, "0")}</span>
                <div className="mt-8 border-t border-slate-200 pt-8">
                  <h3 className="text-xl font-bold text-[#0B1F3A]">{s.title}</h3>
                  <p className="mt-6 leading-8 text-[#5b6676]">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <NextChapterCTA />
      <Footer />
    </main>
  );
}