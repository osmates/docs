import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import starlightLinksValidator from "starlight-links-validator";
import starlightLlmsTxt from "starlight-llms-txt";
import starlightPageActions from "starlight-page-actions";
import starlightSidebarTopics from "starlight-sidebar-topics";
import { topics } from "./src/sidebar.mjs";

export default defineConfig({
  site: "https://osmates.com",
  base: "/docs",
  // Workers serves dist at the domain's root, so the pages need their /docs folder in it.
  outDir: "./dist/docs",
  trailingSlash: "never",
  integrations: [
    starlight({
      title: "OSMates",
      description: "Run Windows, Linux, macOS, and FreeBSD machines on your Mac, and let AI agents use them.",
      logo: { src: "./src/assets/icon.png", alt: "" },
      favicon: "/favicon.ico",
      head: [
        { tag: "meta", attrs: { property: "og:image", content: "https://osmates.com/og/docs.png" } },
        { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
      ],
      customCss: ["./src/styles/custom.css"],
      editLink: { baseUrl: "https://github.com/osmates/docs/edit/main/" },
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/osmates/osmates" },
        { icon: "discord", label: "Discord", href: "https://osmates.com/discord" },
      ],
      plugins: [starlightSidebarTopics(topics), starlightPageActions({ share: false }), starlightLlmsTxt(), starlightLinksValidator({ errorOnLocalLinks: false })],
    }),
  ],
});
