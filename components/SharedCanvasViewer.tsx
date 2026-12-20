"use client";

import {
  Tldraw,
  defaultBindingUtils,
  defaultShapeUtils,
  inlineBase64AssetStore,
  type Editor,
  type TLEditorSnapshot,
} from "tldraw";
import "tldraw/tldraw.css";
import { EntityTableShapeUtil } from "@/components/EntityTable/EntityTableShapeUtil";
import { useLocale } from "@/components/LocaleProvider";

const shapeUtils = [...defaultShapeUtils, EntityTableShapeUtil];

export function SharedCanvasViewer({
  snapshot,
}: {
  snapshot: TLEditorSnapshot | null;
}) {
  const { locale } = useLocale();
  return (
    <div className="h-full w-full">
      <Tldraw
        snapshot={snapshot ?? undefined}
        assets={inlineBase64AssetStore}
        shapeUtils={shapeUtils}
        bindingUtils={defaultBindingUtils}
        colorScheme="dark"
        locale={locale}
        licenseKey={process.env.NEXT_PUBLIC_TLDRAW_LICENSE_KEY}
        onMount={(editor: Editor) => {
          editor.updateInstanceState({ isReadonly: true });
        }}
      />
    </div>
  );
}
