import { getIcon } from "@/lib/icon-map";
import stats from "@/data/stats.json";
import type { StatsContent } from "@/lib/types";

const content = stats as StatsContent;

export default function Stats() {
  return (
    <section id="product" className="bg-surface py-16">
      <div className="section-container flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
        <div>
          <h2 className="text-3xl font-bold text-ink sm:text-4xl">
            {content.heading}
            <br />
            <span className="text-brand">{content.headingAccent}</span>
          </h2>
          <p className="mt-3 text-ink-soft">{content.subheading}</p>
        </div>

        <dl className="grid grid-cols-2 gap-x-12 gap-y-8">
          {content.stats.map((stat) => {
            const Icon = getIcon(stat.icon);
            return (
              <div key={stat.label} className="flex items-start gap-3">
                <Icon className="mt-1 h-6 w-6 text-brand" strokeWidth={1.75} />
                <div>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-2xl font-bold text-ink">{stat.value}</dd>
                  <p className="text-sm text-ink-soft">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
