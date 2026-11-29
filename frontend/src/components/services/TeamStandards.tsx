import Eyebrow from "@/components/ui/Eyebrow";

const items = [
  { title: "A considered start", text: "We understand your requirements and agree on responsibilities before building your team." },
  { title: "Clear communication", text: "Defined points of contact and regular reviews keep your team connected and informed." },
  { title: "Room to evolve", text: "We review delivery together and adapt the scope as priorities and customer needs change." },
];

export default function TeamStandards() {
  return (
    <section className="bg-[#F4F7FB] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-[60px]">
        <Eyebrow>Your team. Your standards.</Eyebrow>
        <h2 className="mt-8 text-4xl font-bold tracking-tight text-[#0B1F3A] md:text-6xl">
          Designed to work as part of your business.
        </h2>
        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-16">
          {items.map((i) => (
            <div key={i.title}>
              <h3 className="text-2xl font-bold text-[#0B1F3A]">{i.title}</h3>
              <p className="mt-4 text-lg leading-8 text-[#5b6676]">{i.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}