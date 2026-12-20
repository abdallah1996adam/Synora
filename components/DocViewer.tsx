"use client";

import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
import type { Block } from "@blocknote/core";
import { en, fr } from "@blocknote/core/locales";
import { outpostDarkTheme } from "@/lib/blocknote-theme";
import { useLocale } from "@/components/LocaleProvider";

// Read-only doc from its saved JSON copy — used by the public shared link.
export function DocViewer({ content }: { content: Block[] | null }) {
  const { locale } = useLocale();
  const editor = useCreateBlockNote({
    initialContent: content?.length ? content : undefined,
    dictionary: locale === "fr" ? fr : en,
  }, [locale]);
  return (
    <BlockNoteView editor={editor} editable={false} theme={outpostDarkTheme} />
  );
}
