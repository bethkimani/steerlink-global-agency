import type { Metadata } from "next";
import { Suspense } from "react";
import { TopBarAndHeader } from "@/components/TopBarAndHeader";
import { Footer } from "@/components/Footer";
import PageHero from "@/components/ui/PageHero";
import ContactSection from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us | Steerlink Global Agency",
  description: "Connect with the Steerlink team about outsourcing, hiring or careers.",
};

type Props = { searchParams: Promise<{ enquiry?: string | string[] }> };

async function ContactEnquiry({ searchParams }: Props) {
  const { enquiry } = await searchParams;
  const initialEnquiry = Array.isArray(enquiry) ? enquiry[0] : enquiry;

  return <ContactSection initialEnquiry={initialEnquiry} />;
}

export default function ContactPage({ searchParams }: Props) {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <TopBarAndHeader />
      <PageHero
        eyebrow="Contact us"
        title="Let’s start a conversation."
        subtitle="Tell us about your goals and we’ll help you find the right people, processes and support."
      />
      <Suspense fallback={<div className="min-h-[700px] bg-[#F4F7FB] md:min-h-[900px]" />}>
        <ContactEnquiry searchParams={searchParams} />
      </Suspense>
      <Footer />
    </main>
  );
}