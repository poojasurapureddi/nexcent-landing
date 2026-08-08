import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { getIcon } from "@/lib/icon-map";
import { Send } from "lucide-react";
import footer from "@/data/footer.json";
import cta from "@/data/cta.json";
import Button from "@/components/ui/Button";
import type { FooterContent, CTAContent } from "@/lib/types";

const content = footer as FooterContent;
const ctaContent = cta as CTAContent;

// Server-rendered footer, including the closing CTA band above it.
// All copy, links, and social icons are sourced from data/*.json.
export default function Footer() {
  return (
    <>
      <section className="bg-surface py-20 text-center">
        <div className="section-container">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold text-ink sm:text-4xl">
            {ctaContent.heading}
          </h2>
          <div className="mt-8">
            <Button href={ctaContent.ctaHref} icon={<span aria-hidden>→</span>}>
              {ctaContent.ctaLabel}
            </Button>
          </div>
        </div>
      </section>

      <footer className="bg-surface-dark py-16 text-white">
        <div className="section-container grid grid-cols-1 gap-12 md:grid-cols-4">
          <div>
            <Logo name={content.brand} variant="light" />
            <p className="mt-4 text-sm text-white/60">{content.copyright}</p>
            <p className="text-sm text-white/60">All rights reserved</p>
            <div className="mt-6 flex gap-3">
              {content.socialLinks.map((social) => {
                const Icon = getIcon(social.icon);
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </div>
          </div>

          {content.linkGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-white">{group.title}</h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-white/60 hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-semibold text-white">{content.newsletter.title}</h3>
            <form className="mt-4 flex items-center gap-2 rounded-lg bg-white/10 p-1.5">
              <label htmlFor="newsletter-email" className="sr-only">
                {content.newsletter.placeholder}
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder={content.newsletter.placeholder}
                className="w-full bg-transparent px-2 text-sm text-white placeholder:text-white/50 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-brand text-white"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </footer>
    </>
  );
}
