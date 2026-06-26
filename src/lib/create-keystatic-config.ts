import { config, singleton } from "@keystatic/core";

import { keystaticLabels } from "@/lib/keystatic-labels";
import { buildSiteSchema } from "@/lib/sections/keystatic-schemas";

export function createKeystaticConfig() {
  const l = keystaticLabels;

  return config({
    storage: {
      kind: "local",
    },
    singletons: {
      site: singleton({
        label: l.singletonLabel,
        path: "src/content/site",
        previewUrl: "/",
        schema: buildSiteSchema(),
      }),
    },
  });
}
