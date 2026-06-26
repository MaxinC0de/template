export type SectionType = "hero" | "services" | "gallery" | "about" | "contact";

export type HeroVariant = "centered" | "split";
export type ServicesVariant = "cards-3" | "cards-2" | "list";
export type GalleryVariant = "grid" | "grid-2";
export type AboutVariant = "centered" | "split-image";
export type ContactVariant = "email" | "form";

export type HeroSectionContent = {
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  imageSrc: string | null;
};

export type ServiceItem = {
  title: string;
  description: string;
};

export type ServicesSectionContent = {
  title: string;
  items: ServiceItem[];
};

export type GalleryItem = {
  src: string;
  alt: string;
};

export type GallerySectionContent = {
  title: string;
  items: GalleryItem[];
};

export type AboutSectionContent = {
  title: string;
  description: string;
  imageSrc: string | null;
};

export type ContactSectionContent = {
  title: string;
  description: string;
  ctaLabel: string;
};

export type PageSection =
  | {
      id: string;
      type: "hero";
      enabled: boolean;
      variant: HeroVariant;
      content: HeroSectionContent;
    }
  | {
      id: string;
      type: "services";
      enabled: boolean;
      variant: ServicesVariant;
      content: ServicesSectionContent;
    }
  | {
      id: string;
      type: "gallery";
      enabled: boolean;
      variant: GalleryVariant;
      content: GallerySectionContent;
    }
  | {
      id: string;
      type: "about";
      enabled: boolean;
      variant: AboutVariant;
      content: AboutSectionContent;
    }
  | {
      id: string;
      type: "contact";
      enabled: boolean;
      variant: ContactVariant;
      content: ContactSectionContent;
    };

export const sectionAnchors: Record<Exclude<SectionType, "hero">, string> = {
  services: "services",
  gallery: "galerie",
  about: "a-propos",
  contact: "contact",
};
