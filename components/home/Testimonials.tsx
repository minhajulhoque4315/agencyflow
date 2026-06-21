import Image from "next/image";
import type { HomepageSection } from "@/lib/services/homepage.service";
import { getSectionAnchor, getSectionLimit, safeUrl } from "@/components/home/utils";
import type { TestimonialRow } from "@/types/database";

export function Testimonials({ section, testimonials }: { section: HomepageSection; testimonials: TestimonialRow[] }) {
  const limit = getSectionLimit(section);
  const items = typeof limit === "number" ? testimonials.slice(0, limit) : testimonials;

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
        {items.map((testimonial) => {
          const imageUrl = safeUrl(testimonial.avatar_url);
          return (
            <article className="rounded-lg border border-line bg-white p-5 shadow-soft" key={testimonial.id}>
              {testimonial.quote ? <p className="text-sm leading-7 text-stone-700">{testimonial.quote}</p> : null}
              <div className="mt-5 flex items-center gap-3">
                {imageUrl ? (
                  <Image
                    alt={testimonial.client_name ?? ""}
                    className="rounded-full object-cover"
                    height={44}
                    src={imageUrl}
                    width={44}
                  />
                ) : null}
                <div>
                  {testimonial.client_name ? <p className="text-sm font-bold text-ink">{testimonial.client_name}</p> : null}
                  {testimonial.company_name ? <p className="text-xs font-semibold text-stone-500">{testimonial.company_name}</p> : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
