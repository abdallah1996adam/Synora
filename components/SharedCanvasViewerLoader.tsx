"use client";

import dynamic from "next/dynamic";

export const SharedCanvasViewer = dynamic(
  () => import("@/components/SharedCanvasViewer").then((m) => m.SharedCanvasViewer),
  { ssr: false },
);
