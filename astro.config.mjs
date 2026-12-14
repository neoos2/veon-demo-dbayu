// VEON demo base: technical setup only. Visual design comes from design/concept.md of each client.
// Stylesheets stay external (never inlined): fonts in tokens.css are referenced relatively (../fonts/…),
// which resolves next to /_astro/ under any --base path (GitHub Pages).
import { defineConfig } from "astro/config";

export default defineConfig({
  build: { inlineStylesheets: "never" },
  compressHTML: true,
});
