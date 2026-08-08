import Image from "next/image";
import community from "@/data/community.json";
import type { CommunityContent } from "@/lib/types";

const content = community as CommunityContent;

export default function Community() {
  return (
    <section id="service" className="pb-20">
      <div className="section-container text-center">
        <h2 className="mx-auto max-w-2xl text-3xl font-bold text-ink sm:text-4xl">
          {content.heading}
        </h2>
        <p className="mt-3 text-ink-soft">{content.subheading}</p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {content.cards.map((card) => (
            <article
              key={card.title}
              className="rounded-xl2 border border-ink/5 bg-white p-8 text-left shadow-card"
            >
              <span className="flex h-14 w-16 items-center justify-center">
                <Image src={card.image} alt="" width={46} height={40} className="h-10 w-auto" />
              </span>
              <h3 className="mt-6 text-xl font-bold text-ink">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
