import type { Block } from "@blocknote/core";
import { notFound } from "next/navigation";
import type { TLEditorSnapshot } from "tldraw";
import { DocViewer } from "@/components/DocEditorLoader";
import { SharedCanvasViewer } from "@/components/SharedCanvasViewerLoader";
import { prisma } from "@/lib/prisma";
import { getServerLocale } from "@/lib/server-locale";
import { translate } from "@/lib/translations";
import { LanguageToggle } from "@/components/LanguageToggle";

export default async function SharedWorkspacePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const locale = await getServerLocale();
  const t = (text: string) => translate(locale, text);
  const { token } = await params;
  const workspace = await prisma.workspace.findUnique({
    where: { shareToken: token },
    select: {
      name: true,
      doc: { select: { content: true } },
      canvas: { select: { content: true } },
    },
  });

  // Disabled, reset, and unknown tokens all look the same to a visitor.
  if (!workspace) notFound();

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/6 bg-background px-4">
        <h1 className="truncate text-sm font-medium">{workspace.name}</h1>
        <div className="ml-4 flex shrink-0 items-center gap-3">
          <span className="text-xs text-muted-foreground">
            {t("Read-only public link")}
          </span>
          <LanguageToggle />
        </div>
      </header>

      <main className="grid min-h-0 flex-1 grid-cols-1 divide-y divide-white/8 md:grid-cols-2 md:divide-x md:divide-y-0">
        <section className="min-h-0 overflow-y-auto p-5">
          <DocViewer content={workspace.doc?.content as Block[] | null} />
        </section>
        <section className="h-[45vh] min-h-0 md:h-auto">
          <SharedCanvasViewer
            snapshot={workspace.canvas?.content as TLEditorSnapshot | null}
          />
        </section>
      </main>
    </div>
  );
}
