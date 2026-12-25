import { defineConfig } from "vite";
import { readFileSync, writeFileSync } from "node:fs";
export default defineConfig(({ isSsrBuild }) => ({
  root: "src",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
  plugins: isSsrBuild
    ? []
    : [
        {
          name: "static-homepage",
          apply: "build",
          transformIndexHtml: {
            order: "post",
            handler(html, { bundle }) {
              for (const file of Object.values(bundle)) {
                if (file.type === "chunk" && file.isEntry) {
                  html = html.replace(
                    /<script type="module"[^>]*src="[^"]+"[^>]*><\/script>/,
                    () =>
                      '<script type="module">' +
                      file.code.replaceAll("</script", "<\\/script") +
                      "</script>",
                  );
                }
                if (file.fileName.endsWith(".css")) {
                  html = html.replace(
                    /<link rel="stylesheet"[^>]*>/,
                    () => "<style>" + file.source + "</style>",
                  );
                }
              }
              return html;
            },
          },
          async closeBundle() {
            const { renderToString } = await import("react-dom/server");
            const { renderPage, slugs } = await import(
              new URL("./dist-ssr/main.js", import.meta.url).href
            );
            const base = readFileSync("dist/index.html", "utf8");
            for (const slug of slugs) {
              const title =
                slug.replaceAll("-", " ").toUpperCase() +
                " | Mednova Healthcares";
              const page = base
                .replace(
                  /<title>[\s\S]*?<\/title>/,
                  "<title>" + title + "</title>",
                )
                .replace(
                  'rel="canonical" href="https://mednovahealthcares.com/"',
                  'rel="canonical" href="https://mednovahealthcares.com/course-' +
                    slug +
                    '.html"',
                )
                .replace(
                  '<div id="root"></div>',
                  () =>
                    '<div id="root">' +
                    renderToString(renderPage(slug)) +
                    "</div>",
                );
              writeFileSync("dist/course-" + slug + ".html", page);
            }
            const html = base.replace(
              '<div id="root"></div>',
              () => '<div id="root">' + renderToString(renderPage()) + "</div>",
            );
            writeFileSync("dist/index.html", html);
            writeFileSync("index.html", html);
          },
        },
      ],
}));
