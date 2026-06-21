import type { HomepageData, HomepageSection } from "@/lib/services/homepage.service";
import { BlogPreview } from "@/components/home/BlogPreview";
import { CaseStudies } from "@/components/home/CaseStudies";
import { CTA } from "@/components/home/CTA";
import { Hero } from "@/components/home/Hero";
import { Pricing } from "@/components/home/Pricing";
import { Services } from "@/components/home/Services";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";

function renderSection(section: HomepageSection, data: HomepageData) {
  switch (section.type) {
    case "hero":
      return <Hero key={section.id} section={section} />;
    case "services":
      return <Services key={section.id} section={section} services={data.services} />;
    case "stats":
      return <Stats key={section.id} section={section} />;
    case "testimonials":
      return <Testimonials key={section.id} section={section} testimonials={data.testimonials} />;
    case "case_studies":
      return <CaseStudies key={section.id} caseStudies={data.caseStudies} section={section} />;
    case "pricing":
      return <Pricing key={section.id} packages={data.packages} section={section} />;
    case "blog_preview":
      return <BlogPreview key={section.id} blogs={data.blogs} section={section} />;
    case "cta":
    case "footer_cta":
      return <CTA key={section.id} section={section} />;
    default:
      return null;
  }
}

export function HomeRenderer({ data }: { data: HomepageData }) {
  return <main className="min-h-screen bg-shell text-ink">{data.sections.map((section) => renderSection(section, data))}</main>;
}
