import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { services } from "@/lib/services";

const company = [
  ["About Steerlink", "/about"],
  ["Industries We Serve", "/industries"],
  ["How It Works", "/how-it-works"],
  ["Careers", "/careers"],
  ["Contact Us", "/contact"],
];
const legal = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms & Conditions", "/terms"],
  ["Cookie Policy", "/cookie-policy"],
];

export default function Footer() {
  const link = "text-[#c3ccd8] transition hover:text-white";
  return (
    <footer className="bg-[#071a2f] text-white">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-12 sm:gap-14 sm:px-6 sm:py-16 md:grid-cols-2 md:px-[60px] lg:grid-cols-[1.3fr_1fr_1.1fr_1.2fr] lg:py-20">
        <div>
          <p className="text-3xl font-extrabold">
            STEERLINK <span className="text-lg font-bold text-[#D4A24C]">GLOBAL</span>
          </p>
          <p className="mt-6 text-xl leading-8 sm:mt-10 sm:text-2xl sm:leading-10">Human connections.<br />Global possibilities.</p>
          <p className="mt-8 max-w-[340px] leading-7 text-[#8e9bb0]">
            Your outsourcing and workforce solutions partner, based in Kenya and built for a connected world.
          </p>
          <p className="mt-10 flex items-center gap-2 text-[#D4A24C]">
            <MapPin className="h-5 w-5" aria-hidden />Nairobi, Kenya
          </p>
          <a href="mailto:info@steerlinkcx.com" className="mt-2 block break-all text-[#c3ccd8] hover:text-white">
            info@steerlinkcx.com
          </a>
        </div>

        <nav aria-label="Our Company">
          <h3 className="text-lg font-bold">Our Company</h3>
          <ul className="mt-8 space-y-4">
            {company.map(([label, href]) => (
              <li key={href}><Link href={href} className={link}>{label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Our Services">
          <h3 className="text-lg font-bold">Our Services</h3>
          <ul className="mt-8 space-y-4">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className={link}>{s.navLabel}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-lg font-bold">Let’s build something better.</h3>
          <p className="mt-8 text-lg leading-8 text-[#c3ccd8]">
            Tell us where you want to go.<br />We’ll help you get there.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-sm bg-[#D4A24C] px-6 py-4 font-semibold text-[#0B1F3A] hover:bg-[#c4923d]"
          >
            Start a Conversation <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
          <p className="mt-10 text-xs font-semibold uppercase text-[#c3ccd8]">Steerlink Global Agency Ltd</p>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-[60px]">
      <div className="flex flex-col gap-4 border-t border-white/15 py-8 text-sm text-[#8e9bb0] md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Steerlink Global Agency Ltd.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {legal.map(([label, href]) => (
              <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>
            ))}
            <li><button type="button" className="hover:text-white">Cookie settings</button></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}