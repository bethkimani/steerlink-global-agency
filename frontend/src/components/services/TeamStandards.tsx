import Eyebrow from "@/components/ui/Eyebrow";

const items = [
  { title: "A considered start", text: "We understand your requirements and agree on responsibilities before building your team." },
  { title: "Clear communication", text: "Defined points of contact and regular reviews keep your team connected and informed." },
  { title: "Room to evolve", text: "We review delivery together and adapt the scope as priorities and customer needs change." },
];

export default function TeamStandards() {
  return (
    <section className="bg-[#F4F7FB] py-12 sm:py-20 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-[60px]">
        <Eyebrow>Your team. Your standards.</Eyebrow>
        <h2 className="mt-6 text-3xl font-bold tracking-tight text-[#0B1F3A] sm:mt-8 sm:text-4xl md:text-5xl lg:text-6xl">
          Designed to work as part of your business.
        </h2>
        <div className="mt-10 grid gap-8 md:mt-16 md:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:gap-16">
          {items.map((i) => (
            <div key={i.title}>
              <h3 className="text-xl font-bold text-[#0B1F3A] sm:text-2xl">{i.title}</h3>
              <p className="mt-4 text-base leading-7 text-[#5b6676] sm:text-lg sm:leading-8">{i.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}