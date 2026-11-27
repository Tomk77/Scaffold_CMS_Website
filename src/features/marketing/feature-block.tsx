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
  type MarketingTextComponent,
} from "@/features/marketing/marketing-text";
import type { PageBlock } from "@/lib/cms/schema";

type FeatureBlock = Extract<PageBlock, { __typename: "FeatureBlock" }>;

const icons: Record<string, ReactNode> = {
  tree: <TreeStructure aria-hidden="true" />,
  redirect: <ArrowBendUpLeft aria-hidden="true" />,
  content: <Cube aria-hidden="true" />,
  api: <PlugsConnected aria-hidden="true" />,
};

function FeatureVisual({
  block,
  live,
  Text,
}: {
  block: FeatureBlock;
  live: boolean;
  Text: MarketingTextComponent;
}) {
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
        {block.redirects.map((redirect, index) => (
          <div key={index}>
            <Text
              as="code"
              field="redirects"
              item={{ index, part: 0, parts: 3 }}
              value={redirect.source}
            />
            <ArrowRight aria-hidden="true" />
            <Text
              as="code"
              field="redirects"
              item={{ index, part: 1, parts: 3 }}
              value={redirect.destination}
            />
            <Text
              field="redirects"
              item={{ index, part: 2, parts: 3 }}
              value={String(redirect.statusCode)}
            />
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
          <Text field="recordTitle" value={block.recordTitle ?? ""} />
          {block.recordStatus ? (
            <Text as="i" field="recordStatus" value={block.recordStatus} />
          ) : null}
        </div>
        {block.recordFields.map((field, index) => (
          <div className="record-field" key={index}>
            <Text
              as="bdi"
              field="recordFields"
              item={{ index, part: 0, parts: 2 }}
              value={field.label}
            />
            <Text field="recordFields" item={{ index, part: 1, parts: 2 }} value={field.value} />
          </div>
        ))}
      </div>
    );
  }

  if (block.visual === "code" && block.code) {
    return (
      <div className="code-visual">
        <div>
          <Code aria-hidden="true" />
          <Text as="bdi" field="codeLanguage" value={block.codeLanguage ?? ""} />
        </div>
        <pre>
          <Text as="code" field="code" mode="multiline" value={block.code} />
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
            {block.points.map((point, index) => (
              <li key={index}>
                <CheckCircle weight="fill" aria-hidden="true" />
                <Text as="bdi" field="points" item={{ index }} value={point} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <div className="feature-visual">
        <FeatureVisual block={block} live={Boolean(preview)} Text={Text} />
      </div>
    </article>
  );
}
