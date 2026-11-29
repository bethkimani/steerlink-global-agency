import Link from "next/link";

export function RequestProposal() {
  return (
    <section
      id="request-proposal"
      className="bg-brand-navy px-4 py-12 text-white sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
            — YOUR NEXT CHAPTER STARTS HERE
          </p>
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Better business begins with a conversation.
          </h2>
          <p className="text-sm text-slate-300">
            Let&apos;s find the right people, processes and support for your
            goals.
          </p>
        </div>
        <Link
          href="mailto:hello@steerlinkglobal.com"
          className="rounded-md bg-brand-amber px-6 py-3.5 text-sm font-semibold text-white hover:opacity-95"
        >
          Request a Proposal →
        </Link>
      </div>
    </section>
  );
}