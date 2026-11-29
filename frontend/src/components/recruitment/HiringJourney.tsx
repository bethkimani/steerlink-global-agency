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
    <section className="bg-[#F4F7FB] py-12 sm:py-20 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-[60px]">
        <Eyebrow>A considered hiring journey</Eyebrow>
        <h2 className="mt-6 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:mt-8 sm:text-4xl md:text-5xl lg:text-6xl">
          More than filling a position.
        </h2>

        <div className="mt-10 grid gap-8 md:mt-16 md:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:gap-16">
          {steps.map((step) => (
            <div key={step.title}>
              <h3 className="text-xl font-bold text-[#0B1F3A] sm:text-2xl">{step.title}</h3>
              <p className="mt-4 text-base leading-7 text-[#5b6676] sm:text-lg sm:leading-8">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}