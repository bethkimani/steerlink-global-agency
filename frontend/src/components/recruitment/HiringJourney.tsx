import Eyebrow from "@/components/ui/Eyebrow";

const steps = [
  {
    title: "Understand the role",
    text: "We begin with responsibilities, skill requirements, culture and hiring priorities.",
  },
  {
    title: "Connect with potential",
    text: "Candidate sourcing and screening help identify people suited to the opportunity.",
  },
  {
    title: "Support the transition",
    text: "Interview and onboarding coordination keep employers and candidates informed.",
  },
];

export default function HiringJourney() {
  return (
    <section className="bg-[#F4F7FB] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-[60px]">
        <Eyebrow>A considered hiring journey</Eyebrow>
        <h2 className="mt-8 text-4xl font-bold tracking-tight text-[#0B1F3A] md:text-6xl">
          More than filling a position.
        </h2>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-16">
          {steps.map((step) => (
            <div key={step.title}>
              <h3 className="text-2xl font-bold text-[#0B1F3A]">{step.title}</h3>
              <p className="mt-4 text-lg leading-8 text-[#5b6676]">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}