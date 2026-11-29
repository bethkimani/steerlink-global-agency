import Link from "next/link";
import { Footer } from "@/components/Footer";
import { TopBarAndHeader } from "@/components/TopBarAndHeader";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <TopBarAndHeader />
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-14 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-teal">
          — ABOUT STEERLINK
        </p>
        <h1 className="text-3xl font-extrabold text-brand-navy sm:text-4xl">
          Rooted in Kenya. Ready for the world.
        </h1>
        <p className="text-base text-slate-600">
          Steerlink Global Agency Ltd connects international businesses with
          customer experience, BPO, multilingual support, technical helpdesk,
          virtual assistance, and recruitment talent from Nairobi, Kenya.
        </p>
        <Link
          href="/"
          className="inline-block rounded-md bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
        >
          ← Back to Home
        </Link>
      </main>
      <Footer />
    </div>
  );
}