import Image from "next/image";
import Link from "next/link";
import type { HomepageSection } from "@/lib/services/homepage.service";
import { getSectionAnchor, getSectionLimit, safeUrl } from "@/components/home/utils";
import type { CaseStudyRow } from "@/types/database";

export function CaseStudies({ section, caseStudies }: { section: HomepageSection; caseStudies: CaseStudyRow[] }) {
  const limit = getSectionLimit(section);
  const items = typeof limit === "number" ? caseStudies.slice(0, limit) : caseStudies;

  if (!items.length && !section.title && !section.description && !section.subtitle) {
    return null;
  }

  return (
    <section className="border-y border-line bg-white" id={getSectionAnchor(section)}>
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 max-w-3xl">
          {section.subtitle ? <p className="text-sm font-bold uppercase text-clay">{section.subtitle}</p> : null}
          {section.title ? <h2 className="mt-2 text-3xl font-black text-ink">{section.title}</h2> : null}
          {section.description ? <p className="mt-4 text-sm leading-6 text-stone-700">{section.description}</p> : null}
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {items.map((item) => {
            const imageUrl = safeUrl(item.image_url);
            return (
              <article className="rounded-lg border border-line bg-shell p-5" key={item.id}>
                {imageUrl ? (
                  <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-md">
                    <Image
                      alt={item.title}
                      className="object-cover"
                      fill
                      src={imageUrl}
                      sizes="(min-width: 1024px) 33vw, 100vw"
                    />
                  </div>
                ) : null}
                <h3 className="text-lg font-black text-ink">{item.title}</h3>
                {item.excerpt ? <p className="mt-3 text-sm leading-6 text-stone-600">{item.excerpt}</p> : null}
                {safeUrl(`/${item.slug}`) ? <Link className="absolute size-px overflow-hidden" href={`/${item.slug}`}>{item.title}</Link> : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
