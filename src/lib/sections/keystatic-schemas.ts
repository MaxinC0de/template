import { fields } from "@keystatic/core";

import { keystaticLabels } from "@/lib/keystatic-labels";

const l = keystaticLabels;

const imageField = (label: string) =>
  fields.image({
    label,
    directory: "public/images",
    publicPath: "/images/",
  });

export function buildSectionBlocks() {
  return fields.blocks(
    {
      hero: {
        label: l.blockHero,
        schema: fields.object({
          enabled: fields.checkbox({
            label: l.sectionEnabled,
            defaultValue: true,
          }),
          variant: fields.select({
            label: l.sectionVariant,
            options: [
              { label: l.heroVariantCentered, value: "centered" },
              { label: l.heroVariantSplit, value: "split" },
            ],
            defaultValue: "centered",
          }),
          badge: fields.text({ label: l.badge }),
          title: fields.text({
            label: l.heroTitle,
            multiline: true,
            validation: { isRequired: true },
          }),
          subtitle: fields.text({
            label: l.heroSubtitle,
            multiline: true,
          }),
          ctaLabel: fields.text({ label: l.ctaLabel }),
          image: imageField(l.heroImage),
        }),
      },
      services: {
        label: l.blockServices,
        schema: fields.object({
          enabled: fields.checkbox({
            label: l.sectionEnabled,
            defaultValue: true,
          }),
          variant: fields.select({
            label: l.sectionVariant,
            options: [
              { label: l.servicesVariantCards3, value: "cards-3" },
              { label: l.servicesVariantCards2, value: "cards-2" },
              { label: l.servicesVariantList, value: "list" },
            ],
            defaultValue: "cards-3",
          }),
          title: fields.text({
            label: l.servicesTitle,
            defaultValue: "Services",
          }),
          items: fields.array(
            fields.object({
              title: fields.text({
                label: l.serviceTitle,
                validation: { isRequired: true },
              }),
              description: fields.text({
                label: l.serviceDescription,
                multiline: true,
              }),
            }),
            { label: l.services },
          ),
        }),
      },
      gallery: {
        label: l.blockGallery,
        schema: fields.object({
          enabled: fields.checkbox({
            label: l.sectionEnabled,
            defaultValue: true,
          }),
          variant: fields.select({
            label: l.sectionVariant,
            options: [
              { label: l.galleryVariantGrid, value: "grid" },
              { label: l.galleryVariantGrid2, value: "grid-2" },
            ],
            defaultValue: "grid",
          }),
          title: fields.text({
            label: l.galleryTitle,
            defaultValue: "Galerie",
          }),
          items: fields.array(
            fields.object({
              alt: fields.text({
                label: l.imageAlt,
                validation: { isRequired: true },
              }),
              image: imageField(l.image),
            }),
            { label: l.gallery },
          ),
        }),
      },
      about: {
        label: l.blockAbout,
        schema: fields.object({
          enabled: fields.checkbox({
            label: l.sectionEnabled,
            defaultValue: true,
          }),
          variant: fields.select({
            label: l.sectionVariant,
            options: [
              { label: l.aboutVariantCentered, value: "centered" },
              { label: l.aboutVariantSplit, value: "split-image" },
            ],
            defaultValue: "centered",
          }),
          title: fields.text({
            label: l.aboutTitle,
            defaultValue: "À propos",
          }),
          description: fields.text({
            label: l.aboutText,
            multiline: true,
          }),
          image: imageField(l.aboutImage),
        }),
      },
      contact: {
        label: l.blockContact,
        schema: fields.object({
          enabled: fields.checkbox({
            label: l.sectionEnabled,
            defaultValue: true,
          }),
          variant: fields.select({
            label: l.sectionVariant,
            options: [
              { label: l.contactVariantEmail, value: "email" },
              { label: l.contactVariantForm, value: "form" },
            ],
            defaultValue: "email",
          }),
          title: fields.text({
            label: l.contactTitle,
            defaultValue: "Contact",
          }),
          description: fields.text({
            label: l.contactDescription,
            multiline: true,
          }),
          ctaLabel: fields.text({
            label: l.contactCta,
            defaultValue: "Écrire par email",
          }),
        }),
      },
    },
    {
      label: l.sections,
      description: l.sectionsHelp,
    },
  );
}

export function buildSiteSchema() {
  return {
    siteName: fields.text({
      label: l.siteName,
      validation: { isRequired: true },
    }),
    theme: fields.select({
      label: l.theme,
      options: [
        { label: l.themeWarm, value: "warm" },
        { label: l.themeEmerald, value: "emerald" },
        { label: l.themeOcean, value: "ocean" },
      ],
      defaultValue: "warm",
    }),
    contactEmail: fields.text({ label: l.contactEmail }),
    contactUseForm: fields.checkbox({
      label: l.contactUseForm,
      defaultValue: false,
    }),
    sections: buildSectionBlocks(),
    footer: fields.object(
      {
        copyright: fields.text({ label: l.footerCopyright }),
        showCredit: fields.checkbox({
          label: l.footerShowCredit,
          defaultValue: false,
        }),
        creditLabel: fields.text({ label: l.footerCreditLabel }),
        creditUrl: fields.url({ label: l.footerCreditUrl }),
      },
      { label: l.footerSection },
    ),
  };
}
