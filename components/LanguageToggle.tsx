"use client";

import { useRouter } from "next/navigation";
import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/components/LocaleProvider";
import { translate } from "@/lib/translations";

export function LanguageToggle() {
  const router = useRouter();
  const { locale, setLocale } = useLocale();
  const nextLocale = locale === "fr" ? "en" : "fr";
  const label = nextLocale === "en" ? "English" : "French";

  const toggle = () => {
    setLocale(nextLocale);
    router.refresh();
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={toggle}
      aria-label={translate(locale, `Switch to ${label}`)}
      title={translate(locale, `Switch to ${label}`)}
      className="gap-1.5 px-2"
    >
      <Languages className="size-4" aria-hidden="true" />
      {locale === "fr" ? "EN" : "FR"}
    </Button>
  );
}
