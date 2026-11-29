import Link from "next/link";
import Image from "next/image";

export function TopBarAndHeader() {
  return (
    <div className="w-full border-b border-slate-200 bg-white">
      <div className="bg-brand-navy px-4 py-2 text-xs text-slate-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <span>Nairobi, Kenya. Connected to the world.</span>
          <span>Local expertise. Global possibilities.</span>
        </div>
      </div>

      <header className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/steerlinklogo.png"
            alt="Steerlink Global Agency logo"
            width={48}
            height={48}
            className="h-12 w-12 shrink-0 object-contain"
          />
          <div>
            <p className="text-sm font-extrabold tracking-wide text-brand-navy">
              STEERLINK GLOBAL
            </p>
            <p className="text-[11px] font-semibold tracking-wider text-slate-500">
              AGENCY LTD
            </p>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-700 lg:gap-6">
          <Link href="/" className="font-semibold text-brand-teal">
            Home
          </Link>
          <Link href="/about" className="hover:text-brand-navy">
            About Us
          </Link>
          <Link href="/#services" className="hover:text-brand-navy">
            Services
          </Link>
          <Link href="/#industries" className="hover:text-brand-navy">
            Industries
          </Link>
          <Link href="/#how-it-works" className="hover:text-brand-navy">
            Recruitment
          </Link>
          <Link href="/#request-proposal" className="hover:text-brand-navy">
            Careers
          </Link>
          <Link href="/#request-proposal" className="hover:text-brand-navy">
            Contact
          </Link>
        </nav>

        <Link
          href="/#request-proposal"
          className="rounded-md bg-brand-amber px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
        >
          Request a Proposal →
        </Link>
      </header>
    </div>
  );
}