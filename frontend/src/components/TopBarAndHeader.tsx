"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { services } from "@/lib/services";

export function TopBarAndHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const linkClass = (href: string) =>
    isActive(href)
      ? "font-semibold text-brand-teal"
      : "hover:text-brand-navy";

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        setIsServicesOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  };

  return (
    <div className="w-full border-b border-slate-200 bg-white">
      <div className="bg-brand-navy px-4 py-2 text-xs text-slate-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <span>Nairobi, Kenya. Connected to the world.</span>
          <span>Local expertise. Global possibilities.</span>
        </div>
      </div>

      <header className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8 lg:py-4">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Image
              src="/steerlinklogo.png"
              alt="Steerlink Global Agency logo"
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 object-contain"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-extrabold tracking-wide text-brand-navy">
                STEERLINK GLOBAL
              </p>
              <p className="text-[11px] font-semibold tracking-wider text-slate-500">
                AGENCY LTD
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-3 text-xs font-medium text-slate-700 lg:flex xl:gap-6 xl:text-sm">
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
              className={`inline-flex min-h-11 items-center gap-1.5 py-2 ${linkClass("/services")}`}
            >
              Services
              <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" aria-hidden />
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
            className="hidden min-h-11 items-center justify-center rounded-md bg-brand-amber px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-95 lg:inline-flex"
          >
            Request a Proposal →
          </Link>

          <button
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-slate-200 text-brand-navy hover:bg-slate-50 lg:hidden"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>

        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`relative z-[56] mt-4 max-h-[calc(100vh-8rem)] overflow-y-auto border-t border-slate-200 bg-white pt-3 lg:hidden ${isMenuOpen ? "block" : "hidden"}`}
        >
          <Link
            href="/contact?enquiry=proposal#enquiry-form"
            className="mb-3 flex min-h-11 w-full items-center justify-center rounded-md bg-brand-amber px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
            onClick={closeMenu}
          >
            Request a Proposal →
          </Link>
            <ul className="space-y-1 text-sm font-medium text-slate-700">
              <li>
                <Link href="/" className={`flex min-h-11 items-center rounded px-3 ${linkClass("/")}`} onClick={closeMenu}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className={`flex min-h-11 items-center rounded px-3 ${linkClass("/about")}`} onClick={closeMenu}>
                  About Us
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  className={`flex min-h-11 w-full items-center justify-between rounded px-3 text-left ${linkClass("/services")}`}
                  aria-expanded={isServicesOpen}
                  aria-controls="mobile-services"
                  onClick={() => setIsServicesOpen((open) => !open)}
                >
                  Services
                  <ChevronDown className={`h-4 w-4 transition ${isServicesOpen ? "rotate-180" : ""}`} aria-hidden />
                </button>
                  <ul
                    id="mobile-services"
                    className={`ml-4 border-l border-slate-200 py-1 pl-3 ${isServicesOpen ? "block" : "hidden"}`}
                  >
                    <li>
                      <Link href="/services" className="flex min-h-11 items-center px-3 text-brand-teal" onClick={closeMenu}>
                        Explore all services
                      </Link>
                    </li>
                    {services.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="flex min-h-11 items-center px-3 hover:text-brand-teal"
                          onClick={closeMenu}
                        >
                          {service.navLabel}
                        </Link>
                      </li>
                    ))}
                  </ul>
              </li>
              <li>
                <Link href="/industries" className={`flex min-h-11 items-center rounded px-3 ${linkClass("/industries")}`} onClick={closeMenu}>
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/recruitment" className={`flex min-h-11 items-center rounded px-3 ${linkClass("/recruitment")}`} onClick={closeMenu}>
                  Recruitment
                </Link>
              </li>
              <li>
                <Link href="/careers" className={`flex min-h-11 items-center rounded px-3 ${linkClass("/careers")}`} onClick={closeMenu}>
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className={`flex min-h-11 items-center rounded px-3 ${linkClass("/contact")}`} onClick={closeMenu}>
                  Contact
                </Link>
              </li>
            </ul>
        </nav>
      </header>
    </div>
  );
}