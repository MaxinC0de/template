import { HeroCentered } from "@/components/sections/hero/hero-centered";
import { HeroSplit } from "@/components/sections/hero/hero-split";
import type { PageSection } from "@/lib/sections/types";

type HeroSectionProps = {
  section: Extract<PageSection, { type: "hero" }>;
};

export function HeroSection({ section }: HeroSectionProps) {
  if (section.variant === "split") {
    return <HeroSplit section={section} />;
  }

  return <HeroCentered section={section} />;
}
