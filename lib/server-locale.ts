import { cookies } from "next/headers";
import type { Locale } from "@/lib/translations";

export async function getServerLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const savedLocale = cookieStore.get("synora-locale")?.value;
  if (savedLocale === "fr") return "fr";
  return "en";
}
