import Eyebrow from "@/components/ui/Eyebrow";
import { industries } from "@/lib/industries";

export default function IndustriesSection() {
  return (
    <section className="bg-white py-12 sm:py-20 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-[60px]">
        <Eyebrow>Sector-aligned support</Eyebrow>

        <h2 className="mt-6 text-3xl font-bold leading-[1.2] tracking-tight text-[#0B1F3A] sm:mt-8 sm:text-4xl md:text-5xl lg:text-6xl">
          Different challenges.
          <br className="hidden md:block" />
          {" "}A thoughtful approach to each.
        </h2>

        <p className="mt-6 max-w-[800px] text-base leading-7 text-[#5b6676] sm:mt-10 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
          We agree on the scope, training and processes your industry requires. Regulatory
          responsibilities and any specialist requirements are reviewed with you before engagement.
        </p>

        <ul className="mt-12 grid gap-x-8 gap-y-10 sm:mt-16 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-16 lg:grid-cols-3 xl:mt-20 xl:grid-cols-5">
          {industries.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.title}>
                <Icon className="h-10 w-10 text-[#1BB5A6]" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-6 text-lg font-bold text-[#0B1F3A] sm:mt-8 sm:text-xl">{item.title}</h3>
                <p className="mt-4 text-base leading-7 text-[#5b6676] sm:mt-5 sm:text-lg sm:leading-8">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}