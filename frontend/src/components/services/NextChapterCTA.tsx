import Eyebrow from "@/components/ui/Eyebrow";
import GoldButton from "@/components/ui/GoldButton";

export default function NextChapterCTA() {
  return (
    <section className="bg-[#173b61] py-12 sm:py-16 md:py-28">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-4 sm:gap-10 sm:px-6 md:flex-row md:items-center md:justify-between md:px-[60px]">
        <div>
          <Eyebrow>Your next chapter starts here</Eyebrow>
          <h2 className="mt-6 max-w-[620px] text-3xl font-bold leading-tight tracking-tight text-white sm:mt-8 sm:text-4xl md:text-5xl lg:text-6xl">
            Better business begins with a conversation.
          </h2>
          <p className="mt-6 text-base leading-7 text-white/85 sm:mt-8 sm:text-lg">
            Let’s find the right people, processes and support for your goals.
          </p>
        </div>
        <div className="shrink-0">
          <GoldButton href="/contact">Request a Proposal</GoldButton>
        </div>
      </div>
    </section>
  );
}