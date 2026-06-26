import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { pagePaddingX } from "@/lib/layout";
import type { PageSection } from "@/lib/sections/types";
import { cn } from "@/lib/utils";

type HeroSectionProps = {
  section: Extract<PageSection, { type: "hero" }>;
};

export function HeroSplit({ section }: HeroSectionProps) {
  const { content } = section;

  return (
    <section className={cn("mx-auto max-w-5xl py-16 md:py-24", pagePaddingX)}>
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
        <div>
          {content.badge ? <Badge className="mb-6">{content.badge}</Badge> : null}
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            {content.title}
          </h1>
          {content.subtitle ? (
            <p className="mt-6 text-lg text-muted-foreground">{content.subtitle}</p>
          ) : null}
          <Link href="#contact" className={buttonVariants({ size: "lg", className: "mt-8" })}>
            {content.ctaLabel}
          </Link>
        </div>
        {content.imageSrc ? (
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted">
            <Image
              src={content.imageSrc}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
