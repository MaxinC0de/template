import Link from "next/link";

import type { SiteContent } from "@/lib/get-site-content";
import { pagePaddingX } from "@/lib/layout";
import { cn } from "@/lib/utils";

type SiteFooterProps = {
  footer: SiteContent["footer"];
};

export function SiteFooter({ footer }: SiteFooterProps) {
  return (
    <footer className="border-t py-8">
      <div
        className={cn(
          "mx-auto flex max-w-5xl flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between",
          pagePaddingX,
        )}
      >
        <p>{footer.copyright}</p>
        {footer.showCredit && footer.creditLabel && footer.creditUrl ? (
          <Link href={footer.creditUrl} className="underline hover:text-foreground">
            {footer.creditLabel}
          </Link>
        ) : null}
      </div>
    </footer>
  );
}
