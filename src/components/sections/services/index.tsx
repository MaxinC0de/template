import { SectionHeader } from "@/components/shared/section-header";
import { SectionShell } from "@/components/shared/section-shell";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { PageSection } from "@/lib/sections/types";
import { cn } from "@/lib/utils";

type ServicesSectionProps = {
  section: Extract<PageSection, { type: "services" }>;
};

export function ServicesSection({ section }: ServicesSectionProps) {
  const { content, variant } = section;

  if (variant === "list") {
    return (
      <SectionShell id="services" variant="muted">
        <SectionHeader title={content.title} />
        <ul className="mx-auto max-w-2xl space-y-6">
          {content.items.map((service) => (
            <li key={service.title} className="border-b border-border/60 pb-6 last:border-0">
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="mt-2 text-muted-foreground">{service.description}</p>
            </li>
          ))}
        </ul>
      </SectionShell>
    );
  }

  return (
    <SectionShell id="services" variant="muted">
      <SectionHeader title={content.title} />
      <div
        className={cn(
          "grid gap-6",
          variant === "cards-2" ? "md:grid-cols-2" : "md:grid-cols-3",
        )}
      >
        {content.items.map((service) => (
          <Card key={service.title} className="bg-card/90 transition-shadow hover:shadow-md">
            <CardHeader>
              <CardTitle>{service.title}</CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </SectionShell>
  );
}
