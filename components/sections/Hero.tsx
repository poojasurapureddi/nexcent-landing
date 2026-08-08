import Image from "next/image";
import Button from "@/components/ui/Button";
import hero from "@/data/hero.json";
import type { HeroContent } from "@/lib/types";

const content = hero as HeroContent;

export default function Hero() {
  return (
    <section id="home" className="bg-surface py-16 sm:py-24">
      <div className="section-container grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight text-ink sm:text-5xl lg:text-6xl">
            {content.headingLine1}
            <br />
            <span className="text-brand">{content.headingLine2Accent}</span>
          </h1>
          <p className="mt-6 max-w-md text-base text-ink-soft sm:text-lg">
            {content.subheading}
          </p>
          <div className="mt-8">
            <Button href={content.ctaHref}>{content.ctaLabel}</Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <Image
            src={content.illustration}
            alt="Illustration of a developer working across two screens"
            width={274}
            height={284}
            className="h-auto w-full object-contain"
            priority
          />
        </div>
      </div>

      <div className="mt-12 flex justify-center gap-2" role="tablist" aria-label="Hero slides">
        {Array.from({ length: content.slideCount }).map((_, index) => (
          <span
            key={index}
            role="tab"
            aria-selected={index === content.activeSlide}
            className={`h-2.5 w-2.5 rounded-full ${
              index === content.activeSlide ? "bg-brand" : "bg-ink/15"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
