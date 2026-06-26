import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";
import { GallerySection } from "@/components/sections/gallery";
import { HeroSection } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services";
import type { SiteUiStrings } from "@/lib/i18n";
import type { PageSection } from "@/lib/sections/types";

type SectionRendererProps = {
  section: PageSection;
  contactEmail: string;
  contactUseForm: boolean;
  ui: SiteUiStrings;
};

export function SectionRenderer({
  section,
  contactEmail,
  contactUseForm,
  ui,
}: SectionRendererProps) {
  if (!section.enabled) {
    return null;
  }

  switch (section.type) {
    case "hero":
      return <HeroSection section={section} />;
    case "services":
      return <ServicesSection section={section} />;
    case "gallery":
      return <GallerySection section={section} />;
    case "about":
      return <AboutSection section={section} />;
    case "contact":
      return (
        <ContactSection
          section={section}
          contactEmail={contactEmail}
          contactUseForm={contactUseForm}
          ui={ui}
        />
      );
  }
}
