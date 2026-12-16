"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "./SiteHeader";
import React from "react";

const AppShell = ({ children }: { children: React.ReactNode }) => {
  const pathName = usePathname();
  const isFullScreentRoute =
    pathName?.startsWith("/workspace/") || pathName?.startsWith("/shared/");
  if (isFullScreentRoute) {
    return <>{children}</>;
  }
  return (
    <>
      <SiteHeader />
      <div className="flex flex-1 flex-col pt-18">{children} </div>
    </>
  );
};

export default AppShell;
