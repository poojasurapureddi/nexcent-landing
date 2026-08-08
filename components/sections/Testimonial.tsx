import Image from "next/image";
import Link from "next/link";
import testimonial from "@/data/testimonial.json";
import type { TestimonialContent } from "@/lib/types";

const content = testimonial as TestimonialContent;

export default function Testimonial() {
  return (
    <section id="testimonial" className="bg-surface py-16">
      <div className="section-container grid grid-cols-1 items-center gap-12 lg:grid-cols-[320px_1fr]">
        <Image
          src={content.authorImage}
          alt={`${content.authorName} portrait mark`}
          width={250}
          height={250}
          className="mx-auto h-auto w-full max-w-xs rounded-2xl object-cover"
        />

        <div>
          <blockquote className="text-lg leading-relaxed text-ink-soft">
            &ldquo;{content.quote}&rdquo;
          </blockquote>
          <p className="mt-6 font-semibold text-brand">{content.authorName}</p>
          <p className="text-sm text-ink-soft">{content.authorRole}</p>

          <div className="mt-8 flex flex-wrap items-center gap-8">
            {content.logos.map((logo, index) => (
              <span
                key={`${logo.name}-${index}`}
                aria-label={logo.name}
                className={
                  logo.highlight
                    ? "flex h-10 w-10 items-center justify-center rounded-lg bg-brand-light"
                    : "flex items-center"
                }
              >
                <Image
                  src={logo.image}
                  alt={logo.name}
                  width={40}
                  height={35}
                  className="h-6 w-auto"
                />
              </span>
            ))}
            <Link
              href={content.linkHref}
              className="ml-auto flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark"
            >
              {content.linkLabel} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
