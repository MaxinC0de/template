import Image from "next/image";

import { SectionShell } from "@/components/shared/section-shell";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { PageSection } from "@/lib/sections/types";

type AboutSectionProps = {
  section: Extract<PageSection, { type: "about" }>;
};

export function AboutSection({ section }: AboutSectionProps) {
  const { content, variant } = section;

  if (variant === "split-image" && content.imageSrc) {
    return (
      <SectionShell id="a-propos" variant="muted">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted">
            <Image
              src={content.imageSrc}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="text-2xl font-semibold">{content.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {content.description}
            </p>
          </div>
        </div>
      </SectionShell>
    );
  }

  return (
    <SectionShell id="a-propos" variant="muted">
      <Card className="mx-auto max-w-3xl text-center">
        <CardHeader>
          <CardTitle className="text-2xl">{content.title}</CardTitle>
          <CardDescription className="text-base leading-relaxed">
            {content.description}
          </CardDescription>
        </CardHeader>
      </Card>
    </SectionShell>
  );
}
