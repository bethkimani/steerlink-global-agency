import type { Metadata } from "next";
import { TopBarAndHeader } from "@/components/TopBarAndHeader";
import { Footer } from "@/components/Footer";
import PageHero from "@/components/ui/PageHero";
import IndustriesSection from "@/components/industries/IndustriesSection";
import NextChapterCTA from "@/components/services/NextChapterCTA";

export const metadata: Metadata = {
  title: "Industries We Serve | Steerlink Global Agency",
  description:
    "Customer care, operational support and workforce solutions aligned with the realities of your sector.",
};

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <TopBarAndHeader />
      <PageHero
        eyebrow="Industries we serve"
        title="Your industry. Understood."
        subtitle="Customer care, operational support and workforce solutions aligned with the realities of your sector."
      />
      <IndustriesSection />
      <NextChapterCTA />
      <Footer />
    </main>
  );
}