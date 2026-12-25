import { defineConfig } from "vite";
import { readFileSync, writeFileSync } from "node:fs";
export default defineConfig({
  root: "src",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
  plugins: [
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
      closeBundle() {
        writeFileSync("index.html", readFileSync("dist/index.html"));
      },
    },
  ],
});
