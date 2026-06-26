import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { pagePaddingX } from "@/lib/layout";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  siteName: string;
  ctaLabel: string;
  navLinks: Array<{ href: string; label: string }>;
};

export function SiteHeader({ siteName, ctaLabel, navLinks }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur">
      <div className={cn("mx-auto flex h-16 max-w-5xl items-center gap-3", pagePaddingX)}>
        <Link href="/" className="shrink-0 text-sm font-semibold tracking-tight">
          {siteName}
        </Link>

        {navLinks.length > 0 ? (
          <nav className="hidden flex-1 items-center justify-center gap-6 text-sm text-muted-foreground md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-foreground">
                {link.label}
              </a>
            ))}
          </nav>
        ) : (
          <div className="flex-1" />
        )}

        <Link href="#contact" className={cn(buttonVariants(), "ml-auto shrink-0 text-xs sm:text-sm")}>
          {ctaLabel}
        </Link>
      </div>
    </header>
  );
}
