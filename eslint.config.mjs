import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      "tailwindcss/no-custom-classname": 0,
    "@next/next/no-img-element": 0,
    "@typescript-eslint/consistent-type-imports": "error",
    "prefer-template": "warn",
    "@typescript-eslint/array-type": 2,
    "@typescript-eslint/no-explicit-any": "warn",
    "@typescript-eslint/member-ordering": 2,
    "@typescript-eslint/no-unnecessary-condition": 1,
    "@typescript-eslint/prefer-optional-chain": 2,
    "@typescript-eslint/prefer-string-starts-ends-with": 2,
    "@typescript-eslint/consistent-type-exports": 2,
    "@typescript-eslint/consistent-type-definitions": ["error", "type"],
    },
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
];

export default eslintConfig;
