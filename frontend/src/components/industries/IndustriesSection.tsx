import Eyebrow from "@/components/ui/Eyebrow";
import { industries } from "@/lib/industries";

export default function IndustriesSection() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-[60px]">
        <Eyebrow>Sector-aligned support</Eyebrow>

        <h2 className="mt-8 text-4xl font-bold leading-[1.2] tracking-tight text-[#0B1F3A] md:text-6xl">
          Different challenges.
          <br />
          A thoughtful approach to each.
        </h2>

        <p className="mt-10 max-w-[800px] text-xl leading-9 text-[#5b6676]">
          We agree on the scope, training and processes your industry requires. Regulatory
          responsibilities and any specialist requirements are reviewed with you before engagement.
        </p>

        <ul className="mt-20 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-5">
          {industries.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.title}>
                <Icon className="h-10 w-10 text-[#1BB5A6]" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-8 text-xl font-bold text-[#0B1F3A]">{item.title}</h3>
                <p className="mt-5 text-lg leading-8 text-[#5b6676]">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}