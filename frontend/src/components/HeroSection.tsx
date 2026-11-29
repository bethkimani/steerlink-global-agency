"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface HeroSlide {
  indexLabel: string;
  eyebrow: string;
  headingLine1: string;
  headingHighlight: string;
  description: string;
  showActionButtons?: boolean;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    indexLabel: "01 / 03",
    eyebrow: "YOUR PEOPLE. OUR PURPOSE. GLOBAL POSSIBILITIES.",
    headingLine1: "Exceptional customer experiences.",
    headingHighlight: "Global impact.",
    description:
      "Connect with your customers through people who care. World-class customer experience and outsourcing solutions, delivered from Kenya to the world.",
    showActionButtons: false,
  },
  {
    indexLabel: "02 / 03",
    eyebrow: "THE RIGHT PEOPLE MAKE ALL THE DIFFERENCE.",
    headingLine1: "Exceptional talent.",
    headingHighlight: "Unlimited possibilities.",
    description:
      "Build your next chapter with the right people. Thoughtful recruitment and workforce solutions for ambitious businesses.",
    showActionButtons: true,
  },
  {
    indexLabel: "03 / 03",
    eyebrow: "BASED IN KENYA. BUILT FOR THE WORLD.",
    headingLine1: "From Nairobi.",
    headingHighlight: "To your world.",
    description:
      "Reliable customer experience, BPO, multilingual support, technical helpdesk, virtual assistance, and recruitment.",
    showActionButtons: false,
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeIndex];
  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section className="w-full">
      <div className="relative overflow-hidden bg-brand-navy text-white">
        <Image
          src="/hero-cx-agent.jpg.jpg"
          alt="Customer experience specialist in Nairobi contact centre"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/75 to-brand-navy/35" />

        <div className="relative mx-auto flex min-h-[560px] max-w-7xl flex-col justify-between px-4 py-10 sm:min-h-[580px] sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-4 pt-4">
            <p className="text-[10px] font-bold tracking-wide text-amber-400 sm:text-xs sm:tracking-widest">
              — {currentSlide.eyebrow}
            </p>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
              {currentSlide.headingLine1}{" "}
              <span className="block text-amber-400">
                {currentSlide.headingHighlight}
              </span>
            </h1>
            <p className="max-w-xl text-base text-slate-200 sm:text-lg">
              {currentSlide.description}
            </p>

            {currentSlide.showActionButtons && (
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="#services"
                  className="rounded-md bg-brand-amber px-5 py-3 text-sm font-semibold text-white hover:opacity-95"
                >
                  Explore Recruitment →
                </Link>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
            <div className="flex flex-wrap items-center gap-1 sm:gap-4">
              <span className="text-sm font-bold tracking-wider">
                {currentSlide.indexLabel}
              </span>
              <div className="flex items-center gap-0.5 sm:gap-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.indexLabel}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className="flex h-11 w-11 items-center justify-center"
                  >
                    <span className={`h-1.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-10 bg-brand-amber"
                        : "w-4 bg-white/40"
                    }`} />
                  </button>
                ))}
              </div>
              <button
                type="button"
                aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
                onClick={() => setIsPaused((p) => !p)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-xs font-bold hover:bg-white/15"
              >
                {isPaused ? "▶" : "❚❚"}
              </button>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={prevSlide}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-sm hover:bg-white/15"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={nextSlide}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-sm hover:bg-white/15"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}