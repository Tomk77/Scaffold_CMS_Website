import {
  scaffoldEditableFieldProps,
  scaffoldItemFieldProps,
  type PreviewInlineMode,
  type PreviewItemSeparator,
} from "@scaffold-cms/preview";
import type { ComponentType } from "react";

export interface MarketingTextProps {
  as?: string;
  className?: string;
  /** What visitors see when it differs from the stored value, such as a resolved {token}. */
  display?: string | undefined;
  field: string;
  /** Set when the text is one item, or one `|` column of an item, of a list field. */
  item?:
    { index: number; part?: number; parts?: number; separator?: PreviewItemSeparator } | undefined;
  mode?: PreviewInlineMode | undefined;
  value: string;
}

export type MarketingTextComponent = ComponentType<MarketingTextProps>;

/** Server-rendered text for a CMS field. The annotations stay inert outside the CMS preview. */
export function StaticText({
  as: Tag = "span",
  className,
  display,
  field,
  item,
  mode,
  value,
}: MarketingTextProps) {
  const Element = Tag as "span";
  const annotations = item
    ? scaffoldItemFieldProps(field, item.index, item.part, item.parts, item.separator)
    : scaffoldEditableFieldProps(field, mode);

  return (
    <Element className={className} {...annotations}>
      {display ?? value}
    </Element>
  );
}

/** What the marketing blocks need from the CMS besides their own fields. */
export interface MarketingContext {
  pageCount: number;
  pages: Array<{ id: string; path: string; templateName: string; title: string }>;
  siteName: string;
}

export interface MarketingPreview {
  Text: MarketingTextComponent;
  /** The field being typed in on the page; it stays rendered while it is empty. */
  editing: { blockId: string; fieldKey: string } | null;
}

export const isRemoteImage = (source: string) => /^https?:\/\//i.test(source);
