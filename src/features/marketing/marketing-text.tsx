import { scaffoldEditableFieldProps } from "@scaffold-cms/preview";
import type { ComponentType } from "react";

export interface MarketingTextProps {
  as?: string;
  className?: string;
  field: string;
  value: string;
}

export type MarketingTextComponent = ComponentType<MarketingTextProps>;

/** Server-rendered text for a CMS field. The annotations stay inert outside the CMS preview. */
export function StaticText({ as: Tag = "span", className, field, value }: MarketingTextProps) {
  const Element = Tag as "span";

  return (
    <Element className={className} {...scaffoldEditableFieldProps(field)}>
      {value}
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
