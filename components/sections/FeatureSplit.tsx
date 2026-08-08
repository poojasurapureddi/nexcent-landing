import Image from "next/image";
import Button from "@/components/ui/Button";
import type { SplitFeatureContent } from "@/lib/types";

interface FeatureSplitProps {
  content: SplitFeatureContent;
}

// Reusable image/text split section. Reused for both the "Pixelgrade"
// story and the "footer design" story sections, driven entirely by
// whichever data object is passed in.
export default function FeatureSplit({ content }: FeatureSplitProps) {
  const imageFirst = content.imagePosition === "left";

  return (
    <section id={content.id} className="py-16">
      <div className="section-container grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div className={imageFirst ? "order-1" : "order-2 lg:order-2"}>
          <Image
            src={content.illustration}
            alt=""
            width={content.imageWidth}
            height={content.imageHeight}
            className="mx-auto h-auto w-full max-w-md object-contain"
          />
        </div>
        <div className={imageFirst ? "order-2" : "order-1 lg:order-1"}>
          <h2 className="text-3xl font-bold leading-tight text-ink sm:text-4xl">
            {content.heading}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink-soft">{content.body}</p>
          <div className="mt-8">
            <Button href={content.ctaHref}>{content.ctaLabel}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
