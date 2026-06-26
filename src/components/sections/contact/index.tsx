import { ContactForm } from "@/components/contact-form";
import { SectionShell } from "@/components/shared/section-shell";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { type SiteUiStrings } from "@/lib/i18n";
import type { PageSection } from "@/lib/sections/types";
import { siteConfig } from "@/lib/site-config";

type ContactSectionProps = {
  section: Extract<PageSection, { type: "contact" }>;
  contactEmail: string;
  contactUseForm: boolean;
  ui: SiteUiStrings;
};

export function ContactSection({
  section,
  contactEmail,
  contactUseForm,
  ui,
}: ContactSectionProps) {
  const { content, variant } = section;
  const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(ui.formSubject)}`;
  const showForm =
    variant === "form" && contactUseForm && Boolean(siteConfig.formSpreeId);

  return (
    <SectionShell id="contact">
      <Card className="mx-auto max-w-xl text-center">
        <CardHeader>
          <CardTitle className="text-2xl">{content.title}</CardTitle>
          <CardDescription>{content.description}</CardDescription>
        </CardHeader>
        <CardContent>
          {showForm ? (
            <ContactForm fallbackEmail={contactEmail} ui={ui} />
          ) : (
            <>
              {variant === "form" && contactUseForm && !siteConfig.formSpreeId ? (
                <p className="mb-4 text-sm text-muted-foreground">{ui.formspreeHint}</p>
              ) : null}
              <a href={mailto} className={buttonVariants({ size: "lg" })}>
                {content.ctaLabel}
              </a>
            </>
          )}
        </CardContent>
      </Card>
    </SectionShell>
  );
}
