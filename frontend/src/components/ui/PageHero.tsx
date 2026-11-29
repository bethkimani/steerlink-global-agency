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
      className={`relative isolate overflow-hidden ${
        image
          ? "min-h-[460px] bg-[#0B1F3A] sm:min-h-[500px] md:min-h-[570px]"
          : "min-h-[360px] bg-[#041428] sm:min-h-[400px] md:min-h-[480px]"
      }`}
    >
      {image && (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-right"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1F3A]/95 via-[#0B1F3A]/75 to-[#0B1F3A]/25" />
        </>
      )}
      <div className="mx-auto flex max-w-[1400px] flex-col justify-center px-4 py-12 sm:px-6 sm:py-16 md:px-[60px] md:py-24">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-[1100px] break-words text-3xl font-bold leading-[1.15] tracking-tight text-white sm:mt-8 sm:text-4xl md:text-5xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-[900px] break-words text-base leading-7 text-white/80 sm:mt-8 sm:text-lg md:text-xl md:leading-9 lg:text-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}