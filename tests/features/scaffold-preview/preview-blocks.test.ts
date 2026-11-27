import { describe, expect, it } from "vitest";

import { toPageBlocks } from "@/features/scaffold-preview/preview-blocks";

describe("preview blocks", () => {
  it("shapes editor blocks like the published GraphQL contract", () => {
    const [hero, steps, feature, list] = toPageBlocks([
      {
        id: "hero",
        type: "hero",
        data: {
          headline: "Draft headline",
          primaryLabel: "Start",
          primaryUrl: "/start",
          highlights: "One\n\n Two ",
          imageSrc: "https://cdn.example/a.png",
          imageAlt: "",
        },
      },
      { id: "steps", type: "steps", data: { heading: "How", items: "tree | Model | Keep | it" } },
      {
        id: "feature",
        type: "feature",
        data: { title: "Redirects", redirects: "/old | /new | 302\n/a | /b", points: "Fast" },
      },
      { id: "list", type: "pageList", data: { heading: "Pages", maxItems: "99" } },
    ]);

    expect(hero).toMatchObject({
      __typename: "HeroBlock",
      headline: "Draft headline",
      eyebrow: null,
      highlights: ["One", "Two"],
      imageAlt: "",
    });
    expect(steps).toMatchObject({
      __typename: "StepsBlock",
      steps: [{ icon: "tree", title: "Model", body: "Keep | it" }],
    });
    expect(feature).toMatchObject({
      points: ["Fast"],
      redirects: [
        { source: "/old", destination: "/new", statusCode: 302 },
        { source: "/a", destination: "/b", statusCode: 301 },
      ],
    });
    expect(list).toMatchObject({ __typename: "PageListBlock", maxItems: 24 });
  });

  it("drops block types the website does not know", () => {
    expect(toPageBlocks([{ id: "x", type: "carousel", data: {} }])).toEqual([]);
  });
});
