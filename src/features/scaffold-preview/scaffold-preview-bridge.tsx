"use client";

import { useScaffoldPreview } from "@scaffold-cms/preview/react";

export function ScaffoldPreviewBridge({ siteKey }: { siteKey: string }) {
  useScaffoldPreview({
    cmsOrigin: process.env.NEXT_PUBLIC_SCAFFOLD_CMS_ORIGIN ?? "http://localhost:4000",
    siteKey,
  });

  return null;
}
