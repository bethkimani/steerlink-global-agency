"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { services } from "@/lib/services";

export function TopBarAndHeader() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const linkClass = (href: string) =>
    isActive(href)
      ? "font-semibold text-brand-teal"
      : "hover:text-brand-navy";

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
          <Link href="/" className={linkClass("/")}>
            Home
          </Link>
          <Link href="/about" className={linkClass("/about")}>
            About Us
          </Link>

          {/* Services dropdown: opens on hover or keyboard focus */}
          <div className="group relative">
            <Link
              href="/services"
              className={`inline-flex items-center gap-1.5 py-2 ${linkClass("/services")}`}
            >
              Services
              <svg
                className="h-4 w-4 transition group-hover:rotate-180"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            <div className="invisible absolute left-1/2 top-full z-50 w-[320px] -translate-x-1/2 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="rounded-md border border-slate-200 bg-white px-6 py-6 shadow-xl">
                <Link
                  href="/services"
                  className="flex items-center justify-between pb-5 text-sm font-semibold text-brand-teal"
                >
                  Explore all services <span aria-hidden="true">→</span>
                </Link>
                <ul className="space-y-4">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="block text-sm font-semibold text-brand-navy transition hover:text-brand-teal"
                      >
                        {s.navLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <Link href="/industries" className={linkClass("/industries")}>
            Industries
          </Link>
          <Link href="/recruitment" className={linkClass("/recruitment")}>
            Recruitment
          </Link>
          <Link href="/careers" className={linkClass("/careers")}>
            Careers
          </Link>
          <Link href="/contact" className={linkClass("/contact")}>
            Contact
          </Link>
        </nav>

        <Link
          href="/contact?enquiry=proposal#enquiry-form"
          className="rounded-md bg-brand-amber px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
        >
          Request a Proposal →
        </Link>
      </header>
    </div>
  );
}