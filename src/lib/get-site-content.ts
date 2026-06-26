import { createReader } from "@keystatic/core/reader";

import keystaticConfig from "../../keystatic.config";

import { parseSections } from "@/lib/sections/parse-sections";
import {
  resolveSiteContent,
  themeClassNames,
  type SiteContent,
  type SiteTheme,
} from "@/lib/site-content-defaults";

export type { SiteContent, SiteTheme };

const reader = createReader(process.cwd(), keystaticConfig);

function parseTheme(value: string | null | undefined, fallback: SiteTheme): SiteTheme {
  if (value === "emerald" || value === "ocean" || value === "warm") {
    return value;
  }

  return fallback;
}

export function getThemeClassName(theme: SiteTheme): string {
  return themeClassNames[theme];
}

export async function getSiteContent(): Promise<SiteContent> {
  const defaults = resolveSiteContent();
  const data = await reader.singletons.site.read();

  if (!data) {
    return defaults;
  }

  const rawSections = data.sections as unknown as Array<{
    discriminant: string;
    value: Record<string, unknown>;
  }>;

  return {
    siteName: data.siteName?.trim() || defaults.siteName,
    theme: parseTheme(data.theme, defaults.theme),
    sections: parseSections(rawSections, defaults.sections),
    contactEmail: data.contactEmail ?? defaults.contactEmail,
    contactUseForm: data.contactUseForm ?? defaults.contactUseForm,
    footer: {
      copyright: data.footer.copyright?.trim() || defaults.footer.copyright,
      showCredit: data.footer.showCredit ?? defaults.footer.showCredit,
      creditLabel: data.footer.creditLabel?.trim() || defaults.footer.creditLabel,
      creditUrl: data.footer.creditUrl ?? defaults.footer.creditUrl,
    },
    ui: defaults.ui,
  };
}
