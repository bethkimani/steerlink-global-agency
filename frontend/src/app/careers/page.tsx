import type { Metadata } from "next";
import { TopBarAndHeader } from "@/components/TopBarAndHeader";
import { Footer } from "@/components/Footer";
import PageHero from "@/components/ui/PageHero";
import CareersSection from "@/components/careers/CareersSection";

export const metadata: Metadata = {
  title: "Careers | Steerlink Global Agency",
  description: "Explore confirmed opportunities or prepare your details for future consideration.",
};

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <TopBarAndHeader />
      <PageHero
        eyebrow="Careers"
        title="Grow with a team that connects people."
        subtitle="Explore confirmed opportunities or share your details for future consideration."
        image="/recruitment.jpg.jpg"
      />
      <CareersSection />
      <Footer />
    </main>
  );
}