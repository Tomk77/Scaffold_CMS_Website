import { PlugsConnected } from "@phosphor-icons/react/dist/ssr";

import { SiteShell } from "@/components/site-shell";
import { MarketingBlocks } from "@/features/marketing/marketing-blocks";
import type { MarketingContext } from "@/features/marketing/marketing-text";
import { ScaffoldPreviewRoot } from "@/features/scaffold-preview/scaffold-preview-root";
import type { CmsBootstrap } from "@/lib/cms/schema";

export function MarketingHome({ cms }: { cms: CmsBootstrap | null }) {
  const home = cms?.pages.nodes.find((page) => page.path === "/");
  const context: MarketingContext | null = cms
    ? {
        pageCount: cms.pages.totalCount,
        pages: cms.pages.nodes.map(({ id, path, templateName, title }) => ({
          id,
          path,
          templateName,
          title,
        })),
        siteName: cms.site.name,
      }
    : null;

  return (
    <SiteShell cms={cms} previewBridge={!home}>
      {cms && context && home ? (
        <ScaffoldPreviewRoot context={context} siteKey={cms.site.key}>
          <MarketingBlocks blocks={home.blocks} context={context} />
        </ScaffoldPreviewRoot>
      ) : (
        <section className="section">
          <div className="cms-empty">
            <PlugsConnected aria-hidden="true" />
            <strong>Published homepage content is unavailable</strong>
            <span>Start the CMS and connect a publishable token to load this website.</span>
          </div>
        </section>
      )}
    </SiteShell>
  );
}
