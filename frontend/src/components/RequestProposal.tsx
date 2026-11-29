import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function RequestProposal() {
  return (
    <section
      id="request-proposal"
      className="bg-[#14436B] py-12 text-white sm:py-16 md:py-28"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 px-4 sm:gap-10 sm:px-6 md:flex-row md:items-center md:px-[60px]">
        <div>
          <div className="flex items-center gap-4">
            <span className="h-[2px] w-9 bg-brand-amber" />
            <p className="text-sm font-bold uppercase tracking-wide text-brand-teal">
              Your next chapter starts here
            </p>
          </div>

          <h2 className="mt-6 max-w-[640px] text-3xl font-bold leading-[1.1] tracking-tight sm:mt-8 sm:text-4xl md:text-5xl lg:text-6xl">
            Better business begins with a conversation.
          </h2>

          <p className="mt-6 text-base leading-7 text-white/85 sm:mt-8 sm:text-lg">
            Let&apos;s find the right people, processes and support for your
            goals.
          </p>
        </div>

        <Link
          href="mailto:hello@steerlinkglobal.com"
          className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-3 rounded-sm bg-brand-amber px-6 py-4 text-base font-semibold text-white transition hover:opacity-95 sm:w-auto sm:px-12 sm:py-5 sm:text-xl md:mr-0"
        >
          Request a Proposal
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </section>
  );
}