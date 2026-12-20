import Link from "next/link";
import Image from "next/image";
import {
  Columns3,
  FileText,
  LayoutPanelTop,
  Check,
  MessageSquare,
  MousePointer2,
  Sparkles,
  Users,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { landingContent } from "@/app/_data/landing";
import { Button } from "@/components/ui/button";
import { StartBuildingCta } from "@/components/StartBuildingCta";
import { PricingTable } from "@clerk/nextjs";
import { getServerLocale } from "@/lib/server-locale";
import { translate, type Locale } from "@/lib/translations";

function CanvasMock({ locale }: { locale: Locale }) {
  const copy = landingContent.mocks.canvas;

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#ded8cc] bg-[#f8f6f1] text-[#27241f]">
      <div className="flex h-11 items-center justify-between border-b border-[#ded8cc] bg-white/80 px-3">
        <div className="flex items-center gap-1.5">
          {copy.diagramTypes.map((type, index) => (
            <span
              key={type}
              className={`rounded-md px-2 py-1 text-[9px] font-medium ${
                index === 0 ? "bg-primary/15 text-[#6f4500]" : "text-[#756e63]"
              }`}
            >
              {translate(locale, type)}
            </span>
          ))}
        </div>
        <span className="flex items-center gap-1.5 text-[9px] font-medium text-[#756e63]">
          <span className="size-1.5 animate-pulse rounded-full bg-primary" />
          {translate(locale, copy.drawingStatus)}
        </span>
      </div>

      <div className="relative h-[calc(100%-2.75rem)] overflow-hidden">
        <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(#c9c2b7_1px,transparent_1px)] [background-size:18px_18px]" />

        <div className="absolute left-[8%] top-[35%] w-[24%] rounded-lg border border-[#c7bfa8] bg-white px-3 py-3 text-center text-[10px] font-medium shadow-sm">
          {translate(locale, copy.nodes.request)}
        </div>
        <div className="absolute left-[39%] top-[32%] size-[25%] rotate-45 border border-primary bg-primary/10 shadow-sm">
          <span className="-rotate-45 absolute inset-0 flex items-center justify-center text-[10px] font-medium">
            {translate(locale, copy.nodes.validate)}
          </span>
        </div>
        <div className="absolute right-[7%] top-[35%] w-[24%] rounded-lg border border-[#c7bfa8] bg-white px-3 py-3 text-center text-[10px] font-medium shadow-sm">
          {translate(locale, copy.nodes.workspace)}
        </div>

        <div className="absolute left-[31%] top-[49%] h-px w-[10%] bg-[#978e7d]" />
        <div className="absolute right-[30%] top-[49%] h-px w-[11%] bg-[#978e7d]" />
        <div className="absolute left-[31%] top-[46%] size-2 rotate-45 border-r border-t border-[#978e7d]" />
        <div className="absolute right-[30%] top-[46%] size-2 rotate-45 border-r border-t border-[#978e7d]" />

        <div className="absolute left-[36%] top-[17%] rounded-md border border-primary/40 bg-white px-2.5 py-1.5 text-[9px] font-medium text-[#6f4500] shadow-sm">
          <Sparkles className="mr-1 inline size-3" />
          {translate(locale, copy.prompt)}
        </div>
        <div className="absolute left-[57%] top-[59%]">
          <MousePointer2 className="size-4 fill-primary text-primary" />
          <span className="ml-3 -mt-1 block whitespace-nowrap rounded bg-primary px-1.5 py-0.5 text-[8px] font-medium text-primary-foreground">
            {translate(locale, copy.agentLabel)}
          </span>
        </div>

        <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-md border border-[#ded8cc] bg-white/90 px-2 py-1.5 text-[9px] font-medium shadow-sm">
          <span className="size-1.5 rounded-full bg-primary" />
          {translate(locale, copy.editStatus)}
        </div>
      </div>
    </div>
  );
}

function DocsMock({ locale }: { locale: Locale }) {
  const copy = landingContent.mocks.docs;

  return (
    <div className="aspect-[4/3] w-full rounded-xl border border-border bg-card p-6 sm:p-8">
      <div className="mb-5 flex items-center gap-2">
        <div className="size-2 rounded-full bg-primary" />
        <div className="h-2 w-24 rounded-full bg-foreground/20" />
      </div>
      <div className="mb-3 h-5 w-3/4 rounded bg-foreground/90" />
      <div className="space-y-2">
        <div className="h-2 w-full rounded-full bg-muted-foreground/25" />
        <div className="h-2 w-[92%] rounded-full bg-muted-foreground/25" />
        <div className="h-2 w-[78%] rounded-full bg-muted-foreground/25" />
      </div>
      <div className="mt-6 rounded-lg border border-primary/30 bg-primary/10 p-4">
        <div className="mb-3 flex items-center gap-2 text-xs font-medium text-primary">
          <Sparkles className="size-3.5" />
          {translate(locale, copy.summary)}
        </div>
        <div className="space-y-2">
          <div className="h-2 w-full rounded-full bg-foreground/20" />
          <div className="h-2 w-[84%] rounded-full bg-foreground/20" />
        </div>
      </div>
    </div>
  );
}

function TeamBoardMock({ locale }: { locale: Locale }) {
  const copy = landingContent.mocks.teamBoard;

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex h-12 items-center justify-between border-b border-border px-4">
        <div>
          <div className="text-[10px] font-semibold">
            {translate(locale, copy.workspace)}
          </div>
          <div className="mt-0.5 text-[8px] text-muted-foreground">
            {translate(locale, copy.live)}
          </div>
        </div>
        <div className="flex items-center">
          {["AM", "JL", "SK"].map((initials, index) => (
            <div
              key={initials}
              className={`flex size-6 items-center justify-center rounded-full border-2 border-card text-[8px] font-semibold ${
                index === 0
                  ? "bg-primary text-primary-foreground"
                  : index === 1
                    ? "bg-sky-500 text-white"
                    : "bg-violet-500 text-white"
              } ${index > 0 ? "-ml-1.5" : ""}`}
            >
              {initials}
            </div>
          ))}
          <div className="ml-2 flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-[8px] font-medium text-primary">
            <Users className="size-2.5" />3
          </div>
        </div>
      </div>

      <div className="relative grid h-[calc(100%-3rem)] grid-cols-3 gap-2 p-3">
        {copy.columns.map((column, columnIndex) => (
          <div key={column} className="rounded-lg bg-muted/50 p-2">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[9px] font-medium text-muted-foreground">
                {translate(locale, column)}
              </span>
              <span className="text-[8px] text-muted-foreground">
                {columnIndex + 2}
              </span>
            </div>
            <div className="space-y-2">
              {[0, 1].map((cardIndex) => {
                const titleIndex = columnIndex * 2 + cardIndex;
                const isCollaborative = columnIndex === 1 && cardIndex === 0;

                return (
                  <div
                    key={copy.cardTitles[titleIndex]}
                    className={`rounded-md border bg-background p-2 shadow-sm ${
                      isCollaborative
                        ? "border-primary/50 ring-1 ring-primary/10"
                        : "border-border"
                    }`}
                  >
                    <div className="mb-2 text-[8px] font-medium leading-tight">
                      {translate(locale, copy.cardTitles[titleIndex])}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <span className="size-3 rounded-full bg-foreground/15" />
                        <span className="h-1.5 w-8 rounded-full bg-foreground/10" />
                      </div>
                      <span className="flex items-center gap-0.5 text-[7px] text-muted-foreground">
                        <MessageSquare className="size-2.5" />
                        {cardIndex + 1}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <div className="absolute left-[41%] top-[40%]">
          <MousePointer2 className="size-3.5 fill-sky-500 text-sky-500" />
          <span className="ml-3 -mt-1 block rounded bg-sky-500 px-1 py-0.5 text-[7px] font-medium text-white">
            {translate(locale, copy.cursors[0])}
          </span>
        </div>
        <div className="absolute bottom-[20%] right-[7%]">
          <MousePointer2 className="size-3.5 fill-violet-500 text-violet-500" />
          <span className="ml-3 -mt-1 block rounded bg-violet-500 px-1 py-0.5 text-[7px] font-medium text-white">
            {translate(locale, copy.cursors[1])}
          </span>
        </div>
      </div>
    </div>
  );
}

const featureIcons = {
  canvas: LayoutPanelTop,
  docs: FileText,
  "team-board": Columns3,
};

const featureMocks = {
  canvas: CanvasMock,
  docs: DocsMock,
  "team-board": TeamBoardMock,
};

export default async function Home() {
  const locale = await getServerLocale();
  const t = (text: string) => translate(locale, text);
  const { hero, audiences, howItWorks, features, pricing, closing, footer } =
    landingContent;
  const PRICING_TABS =
    "rounded-full px-5 py-1.5 data-active:bg-primary data-active:text-primary-foreground dark:data-active:bg-primary dark!data-active:text-primary-foreground";

  return (
    <main>
      <section className="topo-bg flex min-h-[calc(100svh-4.5rem)] flex-col items-center justify-center px-6 py-24">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <p className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-primary"
            />
            {t(hero.eyebrow)}
          </p>

          <h1 className="max-w-3xl text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            <span className="text-primary">{t(hero.headlinePrefix)}</span>{" "}
            {t(hero.headlineRest)}
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            {t(hero.subtitle)}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <StartBuildingCta>{t(hero.primaryCta)}</StartBuildingCta>
            <Button asChild variant="outline" size="lg">
              <Link href="#how-it-works">{t(hero.secondaryCta)}</Link>
            </Button>
          </div>
        </div>

        <div className="survey-frame mt-20 w-full max-w-7xl">
          <div className="scroll-tilt overflow-hidden rounded-2xl border border-border bg-card">
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="/videos/hero-poster.jpg"
              className="block aspect-video w-full object-cover"
              aria-label={t(hero.videoAriaLabel)}
            >
              <source src="/videos/hero-trimmed.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="audiences-heading"
        className="border-y border-border bg-card/40 px-6 py-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 lg:flex-row lg:justify-between">
          <h2
            id="audiences-heading"
            className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground"
          >
            {t(audiences.eyebrow)}
          </h2>
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-foreground/80">
            {audiences.items.map((audience) => (
              <li key={audience}>{t(audience)}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="how-it-works"
        className="border-y border-border bg-card/30 px-6 py-24 sm:py-32"
        aria-labelledby="how-it-works-heading"
      >
        <div className="mx-auto max-w-7xl">
          <header className="mx-auto max-w-3xl text-center">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-primary">
              {t(howItWorks.eyebrow)}
            </p>
            <h2
              id="how-it-works-heading"
              className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              {t(howItWorks.title)}
            </h2>
            <p className="mt-5 text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
              {t(howItWorks.subtitle)}
            </p>
          </header>

          <div className="relative mt-16 sm:mt-20">
            <div
              aria-hidden="true"
              className="absolute left-7 top-10 bottom-10 border-l border-dashed border-primary/40 md:left-[16.666%] md:right-[16.666%] md:top-7 md:bottom-auto md:border-l-0 md:border-t"
            />
            <div className="relative grid gap-12 md:grid-cols-3 md:gap-8">
              {howItWorks.steps.map((step) => (
                <article
                  key={step.number}
                  className="grid grid-cols-[3.5rem_1fr] gap-5 md:block md:text-center"
                >
                  <div className="relative z-10 flex size-14 items-center justify-center rounded-full border border-primary/40 bg-background font-mono text-sm font-semibold text-primary shadow-[0_0_0_8px_var(--background)] md:mx-auto">
                    {step.number}
                  </div>
                  <div className="pt-2 md:pt-7">
                    <h3 className="text-xl font-semibold">{t(step.title)}</h3>
                    <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground md:mx-auto">
                      {t(step.description)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="product"
        className="scroll-mt-20 px-6 py-24 sm:py-32"
        aria-labelledby="features-heading"
      >
        <div className="mx-auto max-w-7xl">
          <header className="mx-auto max-w-3xl text-center">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-primary">
              {t(features.eyebrow)}
            </p>
            <h2
              id="features-heading"
              className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              {t(features.title)}
            </h2>
            <p className="mt-5 text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
              {t(features.subtitle)}
            </p>
          </header>

          <div className="mt-20 space-y-24 sm:mt-28 sm:space-y-32">
            {features.items.map((feature, index) => {
              const Icon = featureIcons[feature.icon];
              const Mock = featureMocks[feature.icon];

              return (
                <article
                  key={feature.id}
                  className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
                >
                  <div
                    className={index % 2 === 1 ? "lg:order-2" : "lg:order-1"}
                  >
                    <div className="mb-5 flex size-10 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-3xl font-semibold tracking-tight">
                      {t(feature.title)}
                    </h3>
                    <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
                      {t(feature.description)}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {feature.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm text-foreground/80"
                        >
                          <Check
                            className="mt-0.5 size-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          {t(bullet)}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={index % 2 === 1 ? "lg:order-1" : "lg:order-2"}
                  >
                    <Mock locale={locale} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="pricing"
        className="scroll-mt-20 border-y border-border bg-card/30 px-6 py-24 sm:py-32"
        aria-labelledby="pricing-heading"
      >
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-primary">
            {t(pricing.eyebrow)}
          </p>
          <h2
            id="pricing-heading"
            className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            {t(pricing.title)}
          </h2>
          <p className="mt-5 text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            {t(pricing.description)}
          </p>
        </div>

        {/* Clerk's PricingTable needs ~20rem per card. The heading above is
            intentionally narrow, so the tabs get their own container. Personal
            stays at 2-card width; Team needs 3-card width or its third card
            wraps to a second row and looks misaligned. */}
        <Tabs
          defaultValue="user"
          className="mx-auto max-w-5xl items-center gap-10"
        >
          <TabsList className="h-auto rounded-full border border-white/10 bg-white/p-1">
            <TabsTrigger value="user" className={PRICING_TABS}>
              {t("Personal")}
            </TabsTrigger>
            <TabsTrigger value="organisation" className={PRICING_TABS}>
              {t("Team")}
            </TabsTrigger>
          </TabsList>
          <TabsContent value="user" className="mx-auto w-full max-w-3xl">
            <PricingTable for="user" />
          </TabsContent>
          <TabsContent value="organisation" className="w-full">
            <PricingTable for="organization" />
          </TabsContent>
        </Tabs>
      </section>

      <section className="topo-bg px-6 py-24 sm:py-32">
        <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-[1fr_15rem]">
          <div className="text-center lg:text-left">
            <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              {t(closing.title)}
            </h2>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
              {t(closing.subtitle)}
            </p>
            <StartBuildingCta className="mt-8">{t(closing.cta)}</StartBuildingCta>
          </div>
          <Image
            src="/brand/mascot-dark.png"
              alt={t(closing.mascotAlt)}
            width={240}
            height={240}
            className="mx-auto h-auto w-48 sm:w-60"
          />
        </div>
      </section>

      <footer className="border-t border-border px-6 py-8 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          {t(footer.text)}
        </p>
      </footer>
    </main>
  );
}
