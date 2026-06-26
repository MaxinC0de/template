"use client";

import { makePage } from "@keystatic/next/ui/app";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import { createKeystaticConfig } from "@/lib/create-keystatic-config";

const Page = makePage(createKeystaticConfig());
const ADMIN_SITE_PATH = "/keystatic/singleton/site";

export default function KeystaticShell() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/keystatic" || pathname === "/keystatic/") {
      router.replace(ADMIN_SITE_PATH);
    }
  }, [pathname, router]);

  return (
    <div className="min-h-screen bg-neutral-950">
      <div className="flex items-center justify-between border-b border-neutral-800 bg-neutral-900 px-4 py-2">
        <p className="text-sm text-neutral-300">Contenu du site (site.yaml)</p>
        <Link
          href="/"
          className="inline-flex h-9 items-center rounded-md border border-neutral-700 bg-neutral-800 px-3 text-sm text-neutral-100 transition-colors hover:bg-neutral-700"
        >
          ← Retour au site
        </Link>
      </div>
      <Page />
    </div>
  );
}
