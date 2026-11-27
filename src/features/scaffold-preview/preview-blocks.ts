import type { PreviewBlockSnapshot } from "@scaffold-cms/preview";

import { pageBlockSchema, type PageBlock } from "@/lib/cms/schema";

const typeNames: Record<string, PageBlock["__typename"]> = {
  hero: "HeroBlock",
  richtext: "RichTextBlock",
  quote: "QuoteBlock",
  image: "ImageBlock",
  cta: "CtaBlock",
  metrics: "MetricsBlock",
  steps: "StepsBlock",
  feature: "FeatureBlock",
  pageList: "PageListBlock",
  faq: "FaqBlock",
};

const optionalKeys = [
  "eyebrow",
  "subheadline",
  "primaryLabel",
  "primaryUrl",
  "secondaryLabel",
  "secondaryUrl",
  "imageSrc",
  "imageAlt",
  "imageLabel",
  "cite",
  "caption",
  "body",
  "button",
  "accessibleLabel",
  "introduction",
  "icon",
  "visual",
  "recordTitle",
  "recordStatus",
  "codeLanguage",
  "code",
  "emptyTitle",
  "emptyBody",
];
const requiredKeys = ["headline", "heading", "title", "text", "alt"];

function lines(value: string | undefined) {
  return (value ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function columns(value: string, count: number) {
  const parts = value.split("|").map((part) => part.trim());
  if (parts.length <= count) return parts;

  return [...parts.slice(0, count - 1), parts.slice(count - 1).join(" | ")];
}

/**
 * Shapes one editor block the way the published GraphQL API delivers it, so the preview renders
 * unsaved content through the same components as the public website.
 */
function toPageBlock(block: PreviewBlockSnapshot): PageBlock | null {
  const typename = typeNames[block.type];
  if (!typename) return null;
  const data = block.data;
  const candidate: Record<string, unknown> = { __typename: typename, id: block.id, version: 1 };
  for (const key of optionalKeys) candidate[key] = data[key] ?? null;
  for (const key of requiredKeys) candidate[key] = data[key] ?? "";
  if (block.type === "richtext") candidate.body = data.body ?? "";
  candidate.highlights = lines(data.highlights);
  candidate.points = lines(data.points);
  candidate.metrics = lines(data.items).map((line) => {
    const [value = "", label = ""] = columns(line, 2);

    return { value, label };
  });
  candidate.steps = lines(data.items).map((line) => {
    const [icon = "", title = "", body = ""] = columns(line, 3);

    return { icon, title, body };
  });
  candidate.questions = lines(data.items).map((line) => {
    const [question = "", answer = ""] = columns(line, 2);

    return { question, answer };
  });
  candidate.redirects = lines(data.redirects).map((line) => {
    const [source = "", destination = "", statusCode = "301"] = columns(line, 3);

    return { source, destination, statusCode: Number(statusCode) === 302 ? 302 : 301 };
  });
  candidate.recordFields = lines(data.recordFields).map((line) => {
    const [label = "", value = ""] = columns(line, 2);

    return { label, value };
  });
  candidate.maxItems = Math.max(1, Math.min(Number(data.maxItems) || 6, 24));
  const parsed = pageBlockSchema.safeParse(candidate);

  return parsed.success ? parsed.data : null;
}

export function toPageBlocks(blocks: PreviewBlockSnapshot[]) {
  return blocks.map(toPageBlock).filter((block) => block !== null);
}
