import Image from "next/image";

import { SectionHeader } from "@/components/shared/section-header";
import { SectionShell } from "@/components/shared/section-shell";
import { Card } from "@/components/ui/card";
import type { PageSection } from "@/lib/sections/types";
import { cn } from "@/lib/utils";

type GallerySectionProps = {
  section: Extract<PageSection, { type: "gallery" }>;
};

export function GallerySection({ section }: GallerySectionProps) {
  const { content, variant } = section;

  return (
    <SectionShell id="galerie">
      <SectionHeader title={content.title} />
      <div
        className={cn(
          "grid gap-4",
          variant === "grid-2" ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3",
        )}
      >
        {content.items.map((image) => (
          <Card
            key={`${image.src}-${image.alt}`}
            className="group gap-0 overflow-hidden p-0 py-0 ring-0 transition-transform hover:scale-[1.02]"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes={variant === "grid-2" ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
              />
            </div>
          </Card>
        ))}
      </div>
    </SectionShell>
  );
}
