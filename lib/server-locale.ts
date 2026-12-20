import { cookies } from "next/headers";
import type { Locale } from "@/lib/translations";

export async function getServerLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  return cookieStore.get("synora-locale")?.value === "en" ? "en" : "fr";
}
