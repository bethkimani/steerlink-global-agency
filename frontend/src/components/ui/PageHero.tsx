import Image from "next/image";
import Eyebrow from "./Eyebrow";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  image?: string;
};

export default function PageHero({ eyebrow = "Our services", title, subtitle, image }: Props) {
  return (
    <section
      className={`relative isolate overflow-hidden ${image ? "bg-[#0B1F3A]" : "bg-[#041428]"}`}
    >
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover object-right" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1F3A]/95 via-[#0B1F3A]/75 to-[#0B1F3A]/25" />
        </>
      )}
      <div
        className={`mx-auto flex max-w-[1400px] flex-col justify-center px-6 py-24 md:px-[60px] ${
          image ? "min-h-[420px] md:min-h-[570px]" : "min-h-[360px] md:min-h-[480px]"
        }`}
      >
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-8 max-w-[1100px] text-5xl font-bold leading-[1.15] tracking-tight text-white md:text-7xl">
          {title}
        </h1>
        <p className="mt-8 max-w-[900px] text-xl leading-9 text-white/80 md:text-2xl">{subtitle}</p>
      </div>
    </section>
  );
}