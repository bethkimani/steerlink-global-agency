import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function RequestProposal() {
  return (
    <section
      id="request-proposal"
      className="bg-[#14436B] py-20 text-white md:py-28"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-10 px-6 md:flex-row md:items-center md:px-[60px]">
        <div>
          <div className="flex items-center gap-4">
            <span className="h-[2px] w-9 bg-brand-amber" />
            <p className="text-sm font-bold uppercase tracking-wide text-brand-teal">
              Your next chapter starts here
            </p>
          </div>

          <h2 className="mt-8 max-w-[640px] text-5xl font-bold leading-[1.1] tracking-tight md:text-6xl">
            Better business begins with a conversation.
          </h2>

          <p className="mt-8 text-lg text-white/85">
            Let&apos;s find the right people, processes and support for your
            goals.
          </p>
        </div>

        <Link
          href="mailto:hello@steerlinkglobal.com"
          className="inline-flex shrink-0 items-center gap-3 rounded-sm bg-brand-amber px-12 py-5 text-xl font-semibold text-white transition hover:opacity-95 md:mr-0"
        >
          Request a Proposal
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}