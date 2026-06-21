import Link from "next/link";
import type { HomepageSection } from "@/lib/services/homepage.service";
import { asArray, getSectionAnchor, getSectionLimit, safeUrl } from "@/components/home/utils";
import { formatMoney } from "@/lib/utils";
import type { PackageRow } from "@/types/database";

export function Pricing({ section, packages }: { section: HomepageSection; packages: PackageRow[] }) {
  const limit = getSectionLimit(section);
  const items = typeof limit === "number" ? packages.slice(0, limit) : packages;

  if (!items.length && !section.title && !section.description && !section.subtitle) {
    return null;
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16" id={getSectionAnchor(section)}>
      <div className="mb-8 max-w-3xl">
        {section.subtitle ? <p className="text-sm font-bold uppercase text-clay">{section.subtitle}</p> : null}
        {section.title ? <h2 className="mt-2 text-3xl font-black text-ink">{section.title}</h2> : null}
        {section.description ? <p className="mt-4 text-sm leading-6 text-stone-700">{section.description}</p> : null}
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {items.map((item) => {
          const href = safeUrl(item.cta_url);
          const features = asArray(item.features).filter((feature): feature is string => typeof feature === "string");
          return (
            <article className="rounded-lg border border-line bg-white p-6 shadow-soft" key={item.id}>
              <h3 className="text-xl font-black text-ink">{item.name}</h3>
              <p className="mt-3 text-3xl font-black text-forest">{formatMoney(item.price_minor, item.currency_code)}</p>
              {item.billing_cycle ? <p className="mt-1 text-sm font-semibold text-stone-500">{item.billing_cycle}</p> : null}
              {item.description ? <p className="mt-4 text-sm leading-6 text-stone-700">{item.description}</p> : null}
              {features.length ? (
                <ul className="mt-5 space-y-2">
                  {features.map((feature) => (
                    <li className="text-sm leading-6 text-stone-700" key={feature}>
                      {feature}
                    </li>
                  ))}
                </ul>
              ) : null}
              {href && item.cta_label ? (
                <Link
                  className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-forest px-4 text-sm font-semibold text-white"
                  href={href}
                >
                  {item.cta_label}
                </Link>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
