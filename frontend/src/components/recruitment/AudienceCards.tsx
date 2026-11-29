import Link from "next/link";
import { ArrowRight, Briefcase, Users } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import GoldButton from "@/components/ui/GoldButton";

export default function AudienceCards() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 md:grid-cols-2 md:gap-[75px] md:px-[60px]">
        {/* For employers */}
        <article className="border-t-4 border-[#1BB5A6] pt-12">
          <Briefcase className="h-12 w-12 text-[#1BB5A6]" strokeWidth={1.5} aria-hidden />
          <div className="mt-10">
            <Eyebrow>For employers</Eyebrow>
          </div>
          <h2 className="mt-8 text-4xl font-bold tracking-tight text-[#0B1F3A] md:text-5xl">
            Build your next great team.
          </h2>
          <p className="mt-8 text-xl leading-9 text-[#5b6676]">
            Define your requirements, connect with suitable candidates and bring structure to your
            hiring journey. Our recruitment support includes talent sourcing, screening, interview
            coordination and onboarding support.
          </p>
          <div className="mt-10">
            <GoldButton href="/contact?enquiry=hiring#enquiry-form">Discuss your hiring needs</GoldButton>
          </div>
        </article>

        {/* For candidates */}
        <article className="border-t-4 border-[#1BB5A6] pt-12">
          <Users className="h-12 w-12 text-[#1BB5A6]" strokeWidth={1.5} aria-hidden />
          <div className="mt-10">
            <Eyebrow>For candidates</Eyebrow>
          </div>
          <h2 className="mt-8 text-4xl font-bold tracking-tight text-[#0B1F3A] md:text-5xl">
            Explore your next chapter.
          </h2>
          <p className="mt-8 text-xl leading-9 text-[#5b6676]">
            Your skills, experience and aspirations matter. Explore confirmed opportunities or
            prepare your CV for future consideration. We do not guarantee employment or publish
            unconfirmed vacancies.
          </p>
          <div className="mt-10">
            <Link
              href="/careers"
              className="inline-flex items-center gap-3 rounded-sm bg-[#1BB5A6] px-7 py-4 text-lg font-semibold text-white transition hover:bg-[#16a093] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A]"
            >
              Explore careers
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}