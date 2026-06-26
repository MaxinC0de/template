import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { pagePaddingX } from "@/lib/layout";
import type { PageSection } from "@/lib/sections/types";
import { cn } from "@/lib/utils";

type HeroSectionProps = {
  section: Extract<PageSection, { type: "hero" }>;
};

export function HeroCentered({ section }: HeroSectionProps) {
  const { content } = section;

  return (
    <section className={cn("mx-auto max-w-5xl py-20 md:py-28", pagePaddingX)}>
      {content.badge ? <Badge className="mb-6">{content.badge}</Badge> : null}
      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
        {content.title}
      </h1>
      {content.subtitle ? (
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{content.subtitle}</p>
      ) : null}
      <Link href="#contact" className={buttonVariants({ size: "lg", className: "mt-8" })}>
        {content.ctaLabel}
      </Link>
    </section>
  );
}
