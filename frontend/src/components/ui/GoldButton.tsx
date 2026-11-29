import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function GoldButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-3 rounded-sm bg-[#D4A24C] px-7 py-4 text-lg font-semibold text-[#0B1F3A] transition hover:bg-[#c4923d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1BB5A6]"
    >
      {children}
      <ArrowRight className="h-5 w-5" aria-hidden />
    </Link>
  );
}