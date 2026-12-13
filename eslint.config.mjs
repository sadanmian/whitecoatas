import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

// Flat config only picks up .js/.mjs/.cjs on its own; list .jsx so the components are
// linted too (without this, next lint skipped every .jsx file silently).
const eslintConfig = [{ files: ["**/*.{js,jsx,mjs}"] }, ...compat.extends("next/core-web-vitals")];

export default eslintConfig;
