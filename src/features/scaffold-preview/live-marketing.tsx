"use client";

import type { PreviewBlockSnapshot, PreviewFieldRef } from "@scaffold-cms/preview";
import { ScaffoldText } from "@scaffold-cms/preview/react";
import { useMemo } from "react";

import { MarketingBlocks } from "@/features/marketing/marketing-blocks";
import type { MarketingContext } from "@/features/marketing/marketing-text";
import { toPageBlocks } from "@/features/scaffold-preview/preview-blocks";

/** The editor's current blocks, rendered in the browser with the public marketing components. */
export default function LiveMarketing({
  blocks,
  context,
  editing,
}: {
  blocks: PreviewBlockSnapshot[];
  context: MarketingContext;
  editing: PreviewFieldRef | null;
}) {
  const pageBlocks = useMemo(() => toPageBlocks(blocks), [blocks]);
  const preview = useMemo(() => ({ Text: ScaffoldText, editing }), [editing]);

  return <MarketingBlocks blocks={pageBlocks} context={context} preview={preview} />;
}
