import type { Metadata } from "next";
import { TopBarAndHeader } from "@/components/TopBarAndHeader";
import { Footer } from "@/components/Footer";
import PageHero from "@/components/ui/PageHero";
import AudienceCards from "@/components/recruitment/AudienceCards";
import HiringJourney from "@/components/recruitment/HiringJourney";
import NextChapterCTA from "@/components/services/NextChapterCTA";

export const metadata: Metadata = {
  title: "Recruitment & Workforce Solutions | Steerlink Global Agency",
  description:
    "Connecting employers with talent and candidates with possibilities, through a thoughtful, people-first hiring approach.",
};

export default function RecruitmentPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <TopBarAndHeader />
      <PageHero
        eyebrow="Recruitment & Workforce Solutions"
        title="The right people change everything."
        subtitle="Connecting employers with talent and candidates with possibilities, through a thoughtful, people-first hiring approach."
        image="/recruitment.jpg.jpg"
      />
      <AudienceCards />
      <HiringJourney />
      <NextChapterCTA />
      <Footer />
    </main>
  );
}