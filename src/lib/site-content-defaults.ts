import { siteUi, type SiteUiStrings } from "@/lib/i18n";
import type { PageSection } from "@/lib/sections/types";

export type SiteTheme = "warm" | "emerald" | "ocean";

export type SiteContent = {
  siteName: string;
  theme: SiteTheme;
  sections: PageSection[];
  contactEmail: string;
  contactUseForm: boolean;
  footer: {
    copyright: string;
    showCredit: boolean;
    creditLabel: string;
    creditUrl: string;
  };
  ui: SiteUiStrings;
};

export const themeClassNames: Record<SiteTheme, string> = {
  warm: "theme-warm",
  emerald: "theme-emerald",
  ocean: "theme-ocean",
};

export const siteDefaults: Omit<SiteContent, "ui"> = {
  siteName: "Studio Lumière",
  theme: "warm",
  contactEmail: "contact@example.com",
  contactUseForm: false,
  footer: {
    copyright: "© Studio Lumière",
    showCredit: false,
    creditLabel: "",
    creditUrl: "",
  },
  sections: [
    {
      id: "hero-default",
      type: "hero",
      enabled: true,
      variant: "centered",
      content: {
        badge: "Site vitrine",
        title: "Capturer l'instant, sublimer l'émotion",
        subtitle: "Photographe portrait & événementiel — Paris & Île-de-France",
        ctaLabel: "Demander un devis",
        imageSrc: null,
      },
    },
    {
      id: "services-default",
      type: "services",
      enabled: true,
      variant: "cards-3",
      content: {
        title: "Services",
        items: [
          {
            title: "Portrait",
            description: "Séances studio ou extérieur, lumière naturelle.",
          },
          {
            title: "Mariage",
            description: "Reportage complet, du préparatif à la soirée.",
          },
          {
            title: "Événementiel",
            description: "Corporate, conférences, soirées privées.",
          },
        ],
      },
    },
    {
      id: "gallery-default",
      type: "gallery",
      enabled: true,
      variant: "grid",
      content: {
        title: "Galerie",
        items: [
          { src: "/images/01-portrait.jpg", alt: "Portrait femme" },
          { src: "/images/02-portrait.jpg", alt: "Portrait homme" },
          { src: "/images/03-wedding.jpg", alt: "Mariage" },
          { src: "/images/04-wedding.jpg", alt: "Couple mariage" },
          { src: "/images/05-event.jpg", alt: "Événement corporate" },
          { src: "/images/06-group.jpg", alt: "Groupe amis" },
        ],
      },
    },
    {
      id: "about-default",
      type: "about",
      enabled: true,
      variant: "centered",
      content: {
        title: "À propos",
        description:
          "Photographe passionné depuis 8 ans. J'accompagne particuliers et professionnels pour des images naturelles et intemporelles.",
        imageSrc: null,
      },
    },
    {
      id: "contact-default",
      type: "contact",
      enabled: true,
      variant: "email",
      content: {
        title: "Contact",
        description: "Décrivez votre projet — réponse sous 24 h.",
        ctaLabel: "Écrire par email",
      },
    },
  ],
};

export function resolveSiteContent(): SiteContent {
  return {
    ...siteDefaults,
    ui: siteUi,
  };
}
