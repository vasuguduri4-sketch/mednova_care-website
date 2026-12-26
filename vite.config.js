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
            const { renderPage, slugs, examPages } = await import(
              new URL("./dist-ssr/main.js", import.meta.url).href
            );
            const base = readFileSync("dist/index.html", "utf8");
            // Static guides share the course stylesheet without loading the interactive app.
            const template = base.replace(
              /<script type="module"[^>]*>[\s\S]*?<\/script>/g,
              "",
            );
            const origin = "https://mednovahealthcares.com";
            const pages = examPages();
            for (const { path, name, description, view } of pages) {
              const title = name + " | Mednova Healthcares";
              const url = origin + path;
              const schema = JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Course",
                name,
                description,
                url,
                provider: {
                  "@type": "Organization",
                  name: "Mednova Healthcares",
                  url: origin + "/",
                },
              });
              const html = template
                .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
                .replace(
                  /(name="description"|property="og:description") content="[^"]*"/g,
                  `$1 content="${description}"`,
                )
                .replace(
                  /property="og:title" content="[^"]*"/,
                  `property="og:title" content="${title}"`,
                )
                .replace(
                  /(rel="canonical" href|property="og:url" content)="[^"]*"/g,
                  `$1="${url}"`,
                )
                .replace(
                  "</head>",
                  `<script type="application/ld+json">${schema}</script></head>`,
                )
                .replace(
                  '<div id="root"></div>',
                  () => '<div id="root">' + renderToString(view) + "</div>",
                );
              writeFileSync("dist" + path, html);
            }
            const sitemap = readFileSync("src/public/sitemap.xml", "utf8");
            writeFileSync(
              "dist/sitemap.xml",
              sitemap.replace(
                "</urlset>",
                pages
                  .map(
                    ({ path }) => `  <url><loc>${origin}${path}</loc></url>\n`,
                  )
                  .join("") + "</urlset>",
              ),
            );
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
