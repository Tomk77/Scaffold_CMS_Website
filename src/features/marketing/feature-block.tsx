import {
  ArrowBendUpLeft,
  ArrowRight,
  CheckCircle,
  Code,
  Cube,
  PlugsConnected,
  TreeStructure,
} from "@phosphor-icons/react/dist/ssr";
import { scaffoldBlockProps, scaffoldImageFieldProps } from "@scaffold-cms/preview";
import Image from "next/image";
import type { ReactNode } from "react";

import {
  isRemoteImage,
  StaticText,
  type MarketingPreview,
} from "@/features/marketing/marketing-text";
import type { PageBlock } from "@/lib/cms/schema";

type FeatureBlock = Extract<PageBlock, { __typename: "FeatureBlock" }>;

const icons: Record<string, ReactNode> = {
  tree: <TreeStructure aria-hidden="true" />,
  redirect: <ArrowBendUpLeft aria-hidden="true" />,
  content: <Cube aria-hidden="true" />,
  api: <PlugsConnected aria-hidden="true" />,
};

function FeatureVisual({ block, live }: { block: FeatureBlock; live: boolean }) {
  if (block.visual === "image" && block.imageSrc && (block.imageAlt || live)) {
    return (
      <Image
        className="feature-image"
        src={block.imageSrc}
        alt={block.imageAlt ?? ""}
        width={920}
        height={540}
        unoptimized={isRemoteImage(block.imageSrc)}
        {...scaffoldImageFieldProps("imageSrc", "imageAlt")}
      />
    );
  }

  if (block.visual === "redirects") {
    return (
      <div className="redirect-visual" aria-label={`${block.title} examples`}>
        {block.redirects.map((redirect) => (
          <div key={`${redirect.source}-${redirect.destination}`}>
            <code>{redirect.source}</code>
            <ArrowRight aria-hidden="true" />
            <code>{redirect.destination}</code>
            <span>{redirect.statusCode}</span>
          </div>
        ))}
      </div>
    );
  }

  if (block.visual === "content") {
    return (
      <div className="content-visual">
        <div className="content-visual-head">
          <Cube weight="fill" aria-hidden="true" />
          <span>{block.recordTitle}</span>
          {block.recordStatus ? <i>{block.recordStatus}</i> : null}
        </div>
        {block.recordFields.map((field) => (
          <label key={field.label}>
            {field.label} <span>{field.value}</span>
          </label>
        ))}
      </div>
    );
  }

  if (block.visual === "code" && block.code) {
    return (
      <div className="code-visual">
        <div>
          <Code aria-hidden="true" /> {block.codeLanguage}
        </div>
        <pre>
          <code>{block.code}</code>
        </pre>
      </div>
    );
  }

  return null;
}

export function MarketingFeatureBlock({
  block,
  index,
  preview,
}: {
  block: FeatureBlock;
  index: number;
  preview?: MarketingPreview | undefined;
}) {
  const Text = preview?.Text ?? StaticText;
  const shown = (fieldKey: string, value: string | null): value is string =>
    Boolean(value) ||
    (preview?.editing?.blockId === block.id && preview.editing.fieldKey === fieldKey);

  return (
    <article
      className={`feature-row ${index % 2 ? "reverse" : ""}`}
      {...scaffoldBlockProps(block.id)}
    >
      <div className="feature-copy">
        {shown("eyebrow", block.eyebrow) ? (
          <span className="eyebrow-pill">
            {icons[block.icon ?? ""] ?? <Cube aria-hidden="true" />}
            <Text field="eyebrow" value={block.eyebrow} />
          </span>
        ) : null}
        <Text as="h3" field="title" value={block.title} />
        {shown("body", block.body) ? <Text as="p" field="body" value={block.body} /> : null}
        {block.points.length ? (
          <ul>
            {block.points.map((point) => (
              <li key={point}>
                <CheckCircle weight="fill" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <div className="feature-visual">
        <FeatureVisual block={block} live={Boolean(preview)} />
      </div>
    </article>
  );
}
