import Image from "next/image";
import type { HomepageSection } from "@/lib/services/homepage.service";
import { getMediaAlt, getSectionAnchor, getSectionLimit, safeUrl } from "@/components/home/utils";
import type { ServiceRow } from "@/types/database";

export function Services({ section, services }: { section: HomepageSection; services: ServiceRow[] }) {
  const limit = getSectionLimit(section);
  const items = typeof limit === "number" ? services.slice(0, limit) : services;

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
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map((service) => {
          const imageUrl = safeUrl(service.image_url ?? service.icon_url);
          return (
            <article className="rounded-lg border border-line bg-white p-5 shadow-soft" key={service.id}>
              {imageUrl ? (
                <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-md bg-shell">
                  <Image
                    alt={getMediaAlt({ alt: service.title })}
                    className="object-cover"
                    fill
                    src={imageUrl}
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                </div>
              ) : null}
              <h3 className="text-lg font-black text-ink">{service.title}</h3>
              {service.description ? <p className="mt-3 text-sm leading-6 text-stone-600">{service.description}</p> : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
