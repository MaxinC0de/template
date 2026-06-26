import type { PageSection } from "./types";

type KeystaticBlock = {
  discriminant: string;
  value: Record<string, unknown>;
};

function resolveImage(image: string | null | undefined): string | null {
  if (!image) {
    return null;
  }

  return image.startsWith("/") ? image : `/images/${image}`;
}

function text(value: unknown, fallback: string): string {
  if (typeof value === "string" && value.trim()) {
    return value;
  }

  return fallback;
}

function parseHeroBlock(
  value: Record<string, unknown>,
  id: string,
  fallback: Extract<PageSection, { type: "hero" }>,
): PageSection {
  return {
    id,
    type: "hero",
    enabled: (value.enabled as boolean | undefined) ?? fallback.enabled,
    variant: value.variant === "split" ? "split" : fallback.variant,
    content: {
      badge: text(value.badge, fallback.content.badge),
      title: text(value.title, fallback.content.title),
      subtitle: text(value.subtitle, fallback.content.subtitle),
      ctaLabel: text(value.ctaLabel, fallback.content.ctaLabel),
      imageSrc: resolveImage(value.image as string | null) ?? fallback.content.imageSrc,
    },
  };
}

function parseServicesBlock(
  value: Record<string, unknown>,
  id: string,
  fallback: Extract<PageSection, { type: "services" }>,
): PageSection {
  const items = Array.isArray(value.items)
    ? value.items.map((item, index) => {
        const itemRecord = item as Record<string, unknown>;
        const fallbackItem = fallback.content.items[index] ?? fallback.content.items[0];

        return {
          title: text(itemRecord.title, fallbackItem?.title ?? ""),
          description: text(itemRecord.description, fallbackItem?.description ?? ""),
        };
      })
    : fallback.content.items;

  const variant = value.variant;

  return {
    id,
    type: "services",
    enabled: (value.enabled as boolean | undefined) ?? fallback.enabled,
    variant:
      variant === "cards-2" || variant === "list" ? variant : fallback.variant,
    content: {
      title: text(value.title, fallback.content.title),
      items,
    },
  };
}

function parseGalleryBlock(
  value: Record<string, unknown>,
  id: string,
  fallback: Extract<PageSection, { type: "gallery" }>,
): PageSection {
  const items = Array.isArray(value.items)
    ? value.items.map((item, index) => {
        const itemRecord = item as Record<string, unknown>;
        const fallbackItem = fallback.content.items[index] ?? fallback.content.items[0];

        return {
          alt: text(itemRecord.alt, fallbackItem?.alt ?? ""),
          src: resolveImage(itemRecord.image as string | null) ?? fallbackItem?.src ?? "",
        };
      })
    : fallback.content.items;

  return {
    id,
    type: "gallery",
    enabled: (value.enabled as boolean | undefined) ?? fallback.enabled,
    variant: value.variant === "grid-2" ? "grid-2" : fallback.variant,
    content: {
      title: text(value.title, fallback.content.title),
      items,
    },
  };
}

function parseAboutBlock(
  value: Record<string, unknown>,
  id: string,
  fallback: Extract<PageSection, { type: "about" }>,
): PageSection {
  return {
    id,
    type: "about",
    enabled: (value.enabled as boolean | undefined) ?? fallback.enabled,
    variant: value.variant === "split-image" ? "split-image" : fallback.variant,
    content: {
      title: text(value.title, fallback.content.title),
      description: text(value.description, fallback.content.description),
      imageSrc: resolveImage(value.image as string | null) ?? fallback.content.imageSrc,
    },
  };
}

function parseContactBlock(
  value: Record<string, unknown>,
  id: string,
  fallback: Extract<PageSection, { type: "contact" }>,
): PageSection {
  return {
    id,
    type: "contact",
    enabled: (value.enabled as boolean | undefined) ?? fallback.enabled,
    variant: value.variant === "form" ? "form" : fallback.variant,
    content: {
      title: text(value.title, fallback.content.title),
      description: text(value.description, fallback.content.description),
      ctaLabel: text(value.ctaLabel, fallback.content.ctaLabel),
    },
  };
}

function getFallbackSection(
  type: PageSection["type"],
  defaults: PageSection[],
): PageSection {
  return (
    defaults.find((section) => section.type === type) ?? {
      id: `${type}-fallback`,
      type: "hero",
      enabled: true,
      variant: "centered",
      content: {
        badge: "",
        title: "",
        subtitle: "",
        ctaLabel: "",
        imageSrc: null,
      },
    }
  );
}

export function parseSections(
  raw: KeystaticBlock[] | null | undefined,
  defaults: PageSection[],
): PageSection[] {
  if (!raw || raw.length === 0) {
    return defaults;
  }

  return raw.map((block, index) => {
    const id = `${block.discriminant}-${index}`;
    const value = block.value ?? {};
    const fallback = getFallbackSection(block.discriminant as PageSection["type"], defaults);

    switch (block.discriminant) {
      case "hero":
        return parseHeroBlock(value, id, fallback as Extract<PageSection, { type: "hero" }>);
      case "services":
        return parseServicesBlock(
          value,
          id,
          fallback as Extract<PageSection, { type: "services" }>,
        );
      case "gallery":
        return parseGalleryBlock(value, id, fallback as Extract<PageSection, { type: "gallery" }>);
      case "about":
        return parseAboutBlock(value, id, fallback as Extract<PageSection, { type: "about" }>);
      case "contact":
        return parseContactBlock(
          value,
          id,
          fallback as Extract<PageSection, { type: "contact" }>,
        );
      default:
        return parseHeroBlock(value, id, getFallbackSection("hero", defaults) as Extract<PageSection, { type: "hero" }>);
    }
  });
}

export function getHeroSection(sections: PageSection[]) {
  return sections.find(
    (section): section is Extract<PageSection, { type: "hero" }> =>
      section.type === "hero" && section.enabled,
  );
}

export function getHeroCtaLabel(sections: PageSection[]): string {
  return getHeroSection(sections)?.content.ctaLabel ?? "Contact";
}

export function buildNavLinks(sections: PageSection[]): Array<{ href: string; label: string }> {
  const links: Array<{ href: string; label: string }> = [];

  for (const section of sections) {
    if (!section.enabled || section.type === "hero") {
      continue;
    }

    switch (section.type) {
      case "services":
        links.push({ href: "#services", label: section.content.title });
        break;
      case "gallery":
        links.push({ href: "#galerie", label: section.content.title });
        break;
      case "about":
        links.push({ href: "#a-propos", label: section.content.title });
        break;
      case "contact":
        links.push({ href: "#contact", label: section.content.title });
        break;
    }
  }

  return links;
}
