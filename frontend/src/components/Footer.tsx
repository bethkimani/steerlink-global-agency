import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";

export function Footer() {
  return (
    <footer className="bg-slate-950 px-4 pt-14 pb-8 text-slate-300 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-3">
            <p className="text-xl font-extrabold tracking-wide text-white">
              STEERLINK <span className="text-amber-400">GLOBAL</span>
            </p>
            <p className="text-sm font-medium text-slate-200">
              Human connections.
              <br />
              Global possibilities.
            </p>
            <p className="text-xs leading-relaxed text-slate-400">
              Your outsourcing and workforce solutions partner, based in Kenya and
              built for a connected world.
            </p>
            <div className="space-y-1 pt-1 text-xs text-slate-300">
              <p>📍 Nairobi, Kenya</p>
              <p className="break-all">info@steerlinkcx.com</p>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <p className="font-bold text-white">Our Company</p>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link href="/about" className="hover:text-white">
                  About Steerlink
                </Link>
              </li>
              <li>
                <Link href="/#industries" className="hover:text-white">
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-white">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#request-proposal" className="hover:text-white">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/#request-proposal" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-sm">
            <p className="font-bold text-white">Our Services</p>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link href="/#services" className="hover:text-white">
                  Customer Experience
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white">
                  BPO Services
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white">
                  Multilingual Support
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white">
                  Technical Support
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white">
                  Virtual Assistant Services
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white">
                  Recruitment Solutions
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-sm">
            <p className="font-bold text-white">
              Let&apos;s build something better.
            </p>
            <p className="text-xs leading-relaxed text-slate-400">
              Tell us where you want to go. We&apos;ll help you get there.
            </p>
            <a
              href="mailto:hello@steerlinkglobal.com"
              className="inline-flex min-h-11 items-center rounded-md bg-brand-amber px-4 py-2.5 text-xs font-semibold text-white hover:opacity-95"
            >
              Start a Conversation →
            </a>
            <p className="pt-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              STEERLINK GLOBAL AGENCY LTD
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400">
          <p>© 2026 Steerlink Global Agency Ltd.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-slate-200">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-200">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookie-policy" className="hover:text-slate-200">
              Cookie Policy
            </Link>
            <CookieSettingsButton className="inline-flex min-h-11 items-center hover:text-slate-200" />
          </div>
        </div>
      </div>
    </footer>
  );
}