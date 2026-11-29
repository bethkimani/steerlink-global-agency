import type { ReactNode } from "react";
import { TopBarAndHeader } from "@/components/TopBarAndHeader";
import { Footer } from "@/components/Footer";
import PageHero from "@/components/ui/PageHero";

export type LegalSection = { id: string; title: string; body: ReactNode };

type Props = {
  title: string;
  subtitle: string;
  updated: string;
  sections: LegalSection[];
};

// Styles plain <p>, <ul>, <h3>, <a>, <table> inside the legal text
const prose = [
  "[&_p]:mt-4 [&_p]:text-base [&_p]:leading-7 [&_p]:text-[#5b6676] sm:[&_p]:text-lg sm:[&_p]:leading-8",
  "[&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:text-base [&_ul]:leading-7 [&_ul]:text-[#5b6676] sm:[&_ul]:text-lg sm:[&_ul]:leading-8",
  "[&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#0B1F3A]",
  "[&_a]:font-semibold [&_a]:text-[#1BB5A6] [&_a]:underline",
  "[&_a]:break-all",
  "[&_strong]:font-semibold [&_strong]:text-[#0B1F3A]",
  "[&_table]:mt-6 [&_table]:min-w-[36rem] [&_table]:w-full [&_table]:text-left [&_table]:text-sm sm:[&_table]:text-base",
  "[&_th]:border-b [&_th]:border-slate-300 [&_th]:py-3 [&_th]:pr-4 [&_th]:font-bold [&_th]:text-[#0B1F3A]",
  "[&_td]:border-b [&_td]:border-slate-200 [&_td]:py-3 [&_td]:pr-4 [&_td]:align-top [&_td]:text-[#5b6676]",
].join(" ");

export default function LegalPage({ title, subtitle, updated, sections }: Props) {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <TopBarAndHeader />
      <PageHero eyebrow="Legal" title={title} subtitle={subtitle} />

      <section className="bg-white py-12 sm:py-16 md:py-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-4 sm:px-6 md:gap-12 md:px-[60px] lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-20">
          {/* Table of contents */}
          <aside className="lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:self-start lg:overflow-y-auto">
            <nav aria-label="On this page" className="rounded-md border border-slate-200 bg-[#F4F7FB] p-4 sm:p-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#1BB5A6]">On this page</p>
              <ol className="mt-4 space-y-3 text-[15px] leading-snug">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="block min-h-11 py-2 text-[#0B1F3A] transition hover:text-[#1BB5A6] lg:min-h-0 lg:py-0">
                      {i + 1}. {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          {/* Content */}
          <div className={`min-w-0 max-w-[860px] ${prose}`}>
            <p className="!mt-0 !text-base font-semibold !text-[#0B1F3A]">Last updated: {updated}</p>
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="mt-10 scroll-mt-6 border-t border-slate-200 pt-8 first-of-type:mt-8 sm:mt-12 sm:pt-10">
                  <h2 className="text-2xl font-bold tracking-tight text-[#0B1F3A] sm:text-3xl">
                  {i + 1}. {s.title}
                </h2>
                  <div className="min-w-0 overflow-x-auto">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}