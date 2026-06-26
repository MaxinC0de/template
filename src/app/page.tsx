import { SiteHeader } from "@/components/site-header";
import { SectionRenderer } from "@/components/sections/section-renderer";
import { SiteFooter } from "@/components/site/site-footer";
import { getSiteContent, getThemeClassName } from "@/lib/get-site-content";
import { buildNavLinks, getHeroCtaLabel } from "@/lib/sections/parse-sections";
import { cn } from "@/lib/utils";

export default async function HomePage() {
  const content = await getSiteContent();
  const themeClass = getThemeClassName(content.theme);

  return (
    <div className={cn("min-h-full", themeClass)}>
      <SiteHeader
        siteName={content.siteName}
        ctaLabel={getHeroCtaLabel(content.sections)}
        navLinks={buildNavLinks(content.sections)}
      />
      <main>
        {content.sections.map((section) => (
          <SectionRenderer
            key={section.id}
            section={section}
            contactEmail={content.contactEmail}
            contactUseForm={content.contactUseForm}
            ui={content.ui}
          />
        ))}
      </main>
      <SiteFooter footer={content.footer} />
    </div>
  );
}
