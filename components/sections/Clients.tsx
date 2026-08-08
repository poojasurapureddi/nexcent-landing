import Image from "next/image";
import clients from "@/data/clients.json";
import type { ClientsContent } from "@/lib/types";

const content = clients as ClientsContent;

export default function Clients() {
  return (
    <section className="py-20">
      <div className="section-container text-center">
        <h2 className="text-3xl font-bold text-ink sm:text-4xl">{content.heading}</h2>
        <p className="mt-3 text-ink-soft">{content.subheading}</p>

        <ul className="mt-14 flex flex-wrap items-center justify-center gap-x-14 gap-y-8">
          {content.logos.map((logo, index) => (
            <li key={`${logo.name}-${index}`} aria-label={logo.name}>
              <Image
                src={logo.image}
                alt={logo.name}
                width={40}
                height={40}
                className="h-9 w-auto object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
