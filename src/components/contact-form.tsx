"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { type SiteUiStrings } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

type ContactFormProps = {
  fallbackEmail: string;
  ui: SiteUiStrings;
};

export function ContactForm({ fallbackEmail, ui }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!siteConfig.formSpreeId) {
      window.location.href = `mailto:${fallbackEmail}?subject=${encodeURIComponent(ui.formSubject)}`;
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("loading");

    try {
      const response = await fetch(`https://formspree.io/f/${siteConfig.formSpreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <input type="hidden" name="_subject" value={ui.formSubject} />

      <div className="space-y-2">
        <Label htmlFor="name">{ui.formName}</Label>
        <Input id="name" name="name" required placeholder={ui.formPlaceholderName} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">{ui.formEmail}</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          placeholder={ui.formPlaceholderEmail}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">{ui.formMessage}</Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={ui.formPlaceholderMessage}
        />
      </div>

      <Button type="submit" disabled={status === "loading"} className="w-full sm:w-auto">
        {status === "loading" ? ui.formSending : ui.formSubmit}
      </Button>

      {status === "success" && <p className="text-sm text-emerald-600">{ui.formSuccess}</p>}
      {status === "error" && (
        <p className="text-sm text-destructive">
          {ui.formError} {fallbackEmail}.
        </p>
      )}
    </form>
  );
}
