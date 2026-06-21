import Image from "next/image";
import Link from "next/link";
import type { HomepageSection } from "@/lib/services/homepage.service";
import { getSectionAnchor, getSectionLimit, safeUrl } from "@/components/home/utils";
import type { BlogRow } from "@/types/database";

export function BlogPreview({ section, blogs }: { section: HomepageSection; blogs: BlogRow[] }) {
  const limit = getSectionLimit(section);
  const items = typeof limit === "number" ? blogs.slice(0, limit) : blogs;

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
          {items.map((blog) => {
            const imageUrl = safeUrl(blog.featured_image_url);
            return (
              <article className="rounded-lg border border-line bg-shell p-5" key={blog.id}>
                {imageUrl ? (
                  <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-md">
                    <Image
                      alt={blog.title}
                      className="object-cover"
                      fill
                      src={imageUrl}
                      sizes="(min-width: 1024px) 33vw, 100vw"
                    />
                  </div>
                ) : null}
                <h3 className="text-lg font-black text-ink">{blog.title}</h3>
                {blog.excerpt ? <p className="mt-3 text-sm leading-6 text-stone-600">{blog.excerpt}</p> : null}
                {safeUrl(`/${blog.slug}`) ? <Link className="absolute size-px overflow-hidden" href={`/${blog.slug}`}>{blog.title}</Link> : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
