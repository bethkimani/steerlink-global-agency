import Eyebrow from "@/components/ui/Eyebrow";
import GoldButton from "@/components/ui/GoldButton";

export default function NextChapterCTA() {
  return (
    <section className="bg-[#173b61] py-24 md:py-28">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10 px-6 md:flex-row md:items-center md:justify-between md:px-[60px]">
        <div>
          <Eyebrow>Your next chapter starts here</Eyebrow>
          <h2 className="mt-8 max-w-[620px] text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
            Better business begins with a conversation.
          </h2>
          <p className="mt-8 text-lg text-white/85">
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