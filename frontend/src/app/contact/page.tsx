import type { Metadata } from "next";
import { TopBarAndHeader } from "@/components/TopBarAndHeader";
import { Footer } from "@/components/Footer";
import PageHero from "@/components/ui/PageHero";
import ContactSection from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us | Steerlink Global Agency",
  description: "Connect with the Steerlink team about outsourcing, hiring or careers.",
};

// Next 14: use { searchParams: { enquiry?: string } } and drop the await
type Props = { searchParams: Promise<{ enquiry?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { enquiry } = await searchParams;

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <TopBarAndHeader />
      <PageHero
        eyebrow="Contact us"
        title="Let’s start a conversation."
        subtitle="Tell us about your goals and we’ll help you find the right people, processes and support."
      />
      <ContactSection initialEnquiry={enquiry} />
      <Footer />
    </main>
  );
}