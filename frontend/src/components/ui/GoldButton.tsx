import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function GoldButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 w-full items-center justify-center gap-3 rounded-sm bg-[#D4A24C] px-5 py-4 text-base font-semibold text-[#0B1F3A] transition hover:bg-[#c4923d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1BB5A6] sm:w-auto sm:px-7 sm:text-lg"
    >
      {children}
      <ArrowRight className="h-5 w-5" aria-hidden />
    </Link>
  );
}