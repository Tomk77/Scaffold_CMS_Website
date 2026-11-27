import {
  ArrowRight,
  CheckCircle,
  DownloadSimple,
  GitBranch,
  Graph,
  PlugsConnected,
  RocketLaunch,
  Stack,
  TreeStructure,
} from "@phosphor-icons/react/dist/ssr";
import {
  scaffoldBlockProps,
  scaffoldImageFieldProps,
  scaffoldLinkFieldProps,
} from "@scaffold-cms/preview";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { MarketingFeatureBlock } from "@/features/marketing/feature-block";
import {
  isRemoteImage,
  StaticText,
  type MarketingContext,
  type MarketingPreview,
} from "@/features/marketing/marketing-text";
import type { PageBlock } from "@/lib/cms/schema";

const stepIcons: Record<string, ReactNode> = {
  database: <DownloadSimple aria-hidden="true" />,
  tree: <TreeStructure aria-hidden="true" />,
  stack: <Stack aria-hidden="true" />,
  rocket: <RocketLaunch aria-hidden="true" />,
};

function paragraphs(value: string | null) {
  return (value ?? "")
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function replaceTokens(value: string, context: MarketingContext) {
  return value
    .replaceAll("{pageCount}", String(context.pageCount))
    .replaceAll("{siteName}", context.siteName);
}

function LivePageCard({ page }: { page: MarketingContext["pages"][number] }) {
  return (
    <Link className="live-page-card" href={page.path}>
      <span>{page.templateName}</span>
      <h3>{page.title}</h3>
      <code>{page.path}</code>
      <ArrowRight aria-hidden="true" />
    </Link>
  );
}

function MarketingBlock({
  block,
  context,
  preview,
}: {
  block: PageBlock;
  context: MarketingContext;
  preview?: MarketingPreview | undefined;
}) {
  const Text = preview?.Text ?? StaticText;
  const blockProps = scaffoldBlockProps(block.id);
  // A field that is being typed in on the page stays rendered while it is momentarily empty.
  const shown = (fieldKey: string, value: string | null): value is string =>
    Boolean(value) ||
    (preview?.editing?.blockId === block.id && preview.editing.fieldKey === fieldKey);

  if (block.__typename === "HeroBlock") {
    return (
      <section className="hero" id="top" {...blockProps}>
        <div className="hero-copy">
          {shown("eyebrow", block.eyebrow) ? (
            <span className="release-pill">
              <GitBranch weight="fill" aria-hidden="true" />
              <Text field="eyebrow" value={block.eyebrow} />
            </span>
          ) : null}
          <Text as="h1" field="headline" value={block.headline} />
          {shown("subheadline", block.subheadline) ? (
            <Text as="p" field="subheadline" value={block.subheadline} />
          ) : null}
          <div className="hero-actions">
            {shown("primaryLabel", block.primaryLabel) && block.primaryUrl ? (
              <Link
                className="primary-button"
                href={block.primaryUrl}
                {...scaffoldLinkFieldProps("primaryUrl")}
              >
                <Text field="primaryLabel" value={block.primaryLabel} />
                <ArrowRight weight="bold" aria-hidden="true" />
              </Link>
            ) : null}
            {shown("secondaryLabel", block.secondaryLabel) && block.secondaryUrl ? (
              <Link
                className="quiet-button"
                href={block.secondaryUrl}
                {...scaffoldLinkFieldProps("secondaryUrl")}
              >
                <Graph aria-hidden="true" />
                <Text field="secondaryLabel" value={block.secondaryLabel} />
              </Link>
            ) : null}
          </div>
          {block.highlights.length ? (
            <div className="hero-checks">
              {block.highlights.map((highlight) => (
                <span key={highlight}>
                  <CheckCircle weight="fill" aria-hidden="true" />
                  {highlight}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        {block.imageSrc && (block.imageAlt || preview) ? (
          <div className="product-window">
            <div className="window-bar">
              <span />
              <span />
              <span />
              <Text as="code" field="imageLabel" value={block.imageLabel ?? ""} />
            </div>
            <Image
              src={block.imageSrc}
              alt={block.imageAlt ?? ""}
              width={920}
              height={540}
              sizes="(max-width: 768px) 100vw, 1080px"
              priority
              unoptimized={isRemoteImage(block.imageSrc)}
              {...scaffoldImageFieldProps("imageSrc", "imageAlt")}
            />
          </div>
        ) : null}
      </section>
    );
  }

  if (block.__typename === "MetricsBlock") {
    return (
      <section
        className="proof-strip"
        aria-label={block.accessibleLabel ?? undefined}
        {...blockProps}
      >
        {block.metrics.map((item) => (
          <div key={`${item.value}-${item.label}`}>
            <strong>{replaceTokens(item.value, context)}</strong>
            <span>{replaceTokens(item.label, context)}</span>
          </div>
        ))}
      </section>
    );
  }

  if (block.__typename === "StepsBlock") {
    return (
      <section className="section" id="how-it-works" {...blockProps}>
        <div className="section-heading">
          {shown("eyebrow", block.eyebrow) ? <Text field="eyebrow" value={block.eyebrow} /> : null}
          <Text as="h2" field="heading" value={block.heading} />
          {paragraphs(block.introduction).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="steps-grid">
          {block.steps.map((step, index) => (
            <article key={`${step.title}-${index}`} className="step-card">
              <i>{stepIcons[step.icon] ?? <Stack aria-hidden="true" />}</i>
              <code>{String(index + 1).padStart(2, "0")}</code>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (block.__typename === "PageListBlock") {
    const pages = context.pages.filter((page) => page.path !== "/").slice(0, block.maxItems);

    return (
      <section className="live-section" id="live-content" {...blockProps}>
        <div className="section live-inner">
          <div className="section-heading">
            {shown("eyebrow", block.eyebrow) ? (
              <Text field="eyebrow" value={block.eyebrow} />
            ) : null}
            <Text as="h2" field="heading" value={block.heading} />
            {block.body ? <p>{replaceTokens(block.body, context)}</p> : null}
          </div>
          {pages.length ? (
            <div className="live-grid">
              {pages.map((page) => (
                <LivePageCard key={page.id} page={page} />
              ))}
            </div>
          ) : (
            <div className="cms-empty">
              <PlugsConnected aria-hidden="true" />
              {block.emptyTitle ? <strong>{block.emptyTitle}</strong> : null}
              {block.emptyBody ? <span>{block.emptyBody}</span> : null}
            </div>
          )}
        </div>
      </section>
    );
  }

  if (block.__typename === "FaqBlock") {
    return (
      <section className="section faq-section" {...blockProps}>
        <div className="section-heading">
          {shown("eyebrow", block.eyebrow) ? <Text field="eyebrow" value={block.eyebrow} /> : null}
          <Text as="h2" field="heading" value={block.heading} />
        </div>
        <div className="faq-list">
          {block.questions.map((item) => (
            <details key={item.question}>
              <summary>
                {item.question}
                <span>+</span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    );
  }

  if (block.__typename === "CtaBlock") {
    return (
      <section className="cta-wrap" {...blockProps}>
        <div className="final-cta">
          <Text as="h2" field="heading" value={block.heading} />
          {shown("body", block.body) ? <Text as="p" field="body" value={block.body} /> : null}
          <div>
            {shown("primaryLabel", block.primaryLabel) && block.primaryUrl ? (
              <Link
                className="white-button"
                href={block.primaryUrl}
                {...scaffoldLinkFieldProps("primaryUrl")}
              >
                <Text field="primaryLabel" value={block.primaryLabel} />
                <ArrowRight weight="bold" aria-hidden="true" />
              </Link>
            ) : null}
            {shown("secondaryLabel", block.secondaryLabel) && block.secondaryUrl ? (
              <Link
                className="glass-button"
                href={block.secondaryUrl}
                {...scaffoldLinkFieldProps("secondaryUrl")}
              >
                <Text field="secondaryLabel" value={block.secondaryLabel} />
              </Link>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  return null;
}

export function MarketingBlocks({
  blocks,
  context,
  preview,
}: {
  blocks: PageBlock[];
  context: MarketingContext;
  preview?: MarketingPreview | undefined;
}) {
  const rendered: ReactNode[] = [];
  let featureIndex = 0;

  for (let index = 0; index < blocks.length; index += 1) {
    const block = blocks[index]!;
    if (block.__typename === "FeatureBlock") {
      const featureBlocks: Array<Extract<PageBlock, { __typename: "FeatureBlock" }>> = [];
      while (blocks[index]?.__typename === "FeatureBlock") {
        featureBlocks.push(blocks[index] as Extract<PageBlock, { __typename: "FeatureBlock" }>);
        index += 1;
      }
      index -= 1;

      rendered.push(
        <section className="features section" id="features" key={`features-${block.id}`}>
          {featureBlocks.map((feature) => {
            const currentFeatureIndex = featureIndex;
            featureIndex += 1;

            return (
              <MarketingFeatureBlock
                block={feature}
                index={currentFeatureIndex}
                key={feature.id}
                preview={preview}
              />
            );
          })}
        </section>,
      );
      continue;
    }

    rendered.push(
      <MarketingBlock key={block.id} block={block} context={context} preview={preview} />,
    );
  }

  return rendered;
}
