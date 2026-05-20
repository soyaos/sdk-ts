import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    control: "src/control.ts",
    "openai-compat": "src/openai-compat.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  target: "es2022",
  splitting: false,
  treeshake: true,
  minify: false,
});
