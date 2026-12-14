import { defineConfig } from "vite-plus";

export default defineConfig({
  root: "src",
  fmt: {
    printWidth: 140,
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  server: {
    open: "/pages/index.html",
  },
  optimizeDeps: {
    entries: ["pages/**/*.html"],
  },
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
        silenceDeprecations: [
          "import",
          "if-function",
          "global-builtin",
          "color-functions",
          "slash-div",
        ],
      },
    },
  },
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: "pages/index.html",
        login: "pages/login.html",
        blank: "pages/blank.html",
        nested: "pages/nested.html",
        "nested-deep": "pages/nested-deep.html",
      },
    },
  },
});
