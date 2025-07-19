import globals from "globals";
import tseslint from "typescript-eslint";
import cspell from "@cspell/eslint-plugin/configs";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { files: ["**/*.{js,mjs,cjs,ts,mts,cts}"], languageOptions: { globals: globals.browser } },
  tseslint.configs.recommended,
  cspell.recommended,
]);
