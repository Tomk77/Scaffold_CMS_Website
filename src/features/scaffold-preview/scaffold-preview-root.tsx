"use client";

import { useScaffoldPreview } from "@scaffold-cms/preview/react";
import { lazy, Suspense, type ReactNode } from "react";

import type { MarketingContext } from "@/features/marketing/marketing-text";

const LiveMarketing = lazy(() => import("@/features/scaffold-preview/live-marketing"));

/**
 * Shows the server-rendered published page to visitors. Inside the CMS editor it swaps in the
 * editor's unsaved blocks, which arrive over the origin-checked preview bridge. The live renderer
 * is loaded only then, so public visits never download it.
 */
export function ScaffoldPreviewRoot({
  children,
  context,
  siteKey,
}: {
  children: ReactNode;
  context: MarketingContext;
  siteKey: string;
}) {
  const preview = useScaffoldPreview({
    cmsOrigin: process.env.NEXT_PUBLIC_SCAFFOLD_CMS_ORIGIN ?? "http://localhost:4000",
    siteKey,
  });

  if (!preview.blocks) return children;

  return (
    <Suspense fallback={children}>
      <LiveMarketing blocks={preview.blocks} context={context} editing={preview.editing} />
    </Suspense>
  );
}
