import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";
import AppShell from "@/components/AppShell";
import { UpgradeDialogProvider } from "@/components/UpgradeDialog";
import { LocaleProvider } from "@/components/LocaleProvider";
import type { Locale } from "@/lib/translations";
import { enUS, frFR } from "@clerk/localizations";
import { translate } from "@/lib/translations";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const savedLocale = cookieStore.get("synora-locale")?.value;
  const locale: Locale = savedLocale === "fr" ? "fr" : "en";
  return {
    title: "Synora",
    description: translate(
      locale,
      "A shared workspace for turning ideas into plans with an AI agent.",
    ),
    icons: {
      icon: "/brand/Synora-logo-theme.png",
      apple: "/brand/Synora-logo-theme.png",
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const cookieStore = await cookies();
  const savedLocale = cookieStore.get("synora-locale")?.value;
  const locale: Locale = savedLocale === "fr" ? "fr" : "en";

  return (
    <ClerkProvider
      appearance={{
        theme: dark,
        variables: { colorPrimary: "oklch(0.74 0.16 55)" },
      }}
      localization={locale === "fr" ? frFR : enUS}
    >
      <html
        lang={locale}
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        suppressHydrationWarning
      >
        <body className="min-h-full flex flex-col">
          <LocaleProvider initialLocale={locale}>
            <TooltipProvider>
              <UpgradeDialogProvider>
                <AppShell>{children}</AppShell>
              </UpgradeDialogProvider>
            </TooltipProvider>
            <Toaster richColors position="top-right"></Toaster>
          </LocaleProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
