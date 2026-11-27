import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ScaffoldPreviewBridge } from "@/features/scaffold-preview/scaffold-preview-bridge";
import type { CmsBootstrap } from "@/lib/cms/schema";

export function SiteShell({
  children,
  cms,
  previewBridge = true,
}: {
  children: ReactNode;
  cms: CmsBootstrap | null;
  /** Pages that mount their own preview root turn the standalone bridge off. */
  previewBridge?: boolean;
}) {
  const header = cms?.navigation.find((menu) => menu.location === "header");
  const footer = cms?.navigation.find((menu) => menu.location === "footer");

  return (
    <>
      <SiteHeader items={header?.items} />
      <main>{children}</main>
      <SiteFooter items={footer?.items} />
      {cms && previewBridge ? <ScaffoldPreviewBridge siteKey={cms.site.key} /> : null}
    </>
  );
}
