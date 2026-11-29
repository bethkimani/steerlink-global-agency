import { notFound } from "next/navigation";
import { TopBarAndHeader } from "@/components/TopBarAndHeader";
import { Footer } from "@/components/Footer";
import PageHero from "@/components/ui/PageHero";
import ServiceDetail from "@/components/services/ServiceDetail";
import TeamStandards from "@/components/services/TeamStandards";
import NextChapterCTA from "@/components/services/NextChapterCTA";
import { getService } from "@/lib/services";

export default function ServicePageView({ slug }: { slug: string }) {
  const service = getService(slug);
  if (!service) notFound();

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <TopBarAndHeader />
      <PageHero title={service.title} subtitle={service.tagline} image={service.heroImage} />
      <ServiceDetail service={service} />
      <TeamStandards />
      <NextChapterCTA />
      <Footer />
    </main>
  );
}