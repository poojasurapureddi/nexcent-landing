import Link from "next/link";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import navigation from "@/data/navigation.json";
import type { NavigationContent } from "@/lib/types";

const content = navigation as NavigationContent;

// Server-rendered site header. All labels/links come from data/navigation.json.
export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-surface/95 backdrop-blur">
      <div className="section-container flex h-20 items-center justify-between">
        <Logo name={content.brand} />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {content.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink transition-colors hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-6 md:flex">
          <Link
            href={content.loginHref}
            className="text-sm font-semibold text-brand hover:text-brand-dark"
          >
            {content.loginLabel}
          </Link>
          <Button href={content.signupHref}>{content.signupLabel}</Button>
        </div>

        {/* Mobile nav trigger: content-driven links render in a simple
            details/summary disclosure to avoid client-side JS for SSR. */}
        <details className="lg:hidden">
          <summary className="list-none rounded-md border border-ink/10 px-3 py-2 text-sm font-medium">
            Menu
          </summary>
          <div className="absolute left-0 right-0 mt-2 bg-white p-6 shadow-card">
            <div className="flex flex-col gap-4">
              {content.links.map((link) => (
                <Link key={link.href} href={link.href} className="text-sm font-medium text-ink">
                  {link.label}
                </Link>
              ))}
              <Link href={content.loginHref} className="text-sm font-semibold text-brand">
                {content.loginLabel}
              </Link>
              <Button href={content.signupHref} className="w-fit">
                {content.signupLabel}
              </Button>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
