import { defineConfig, globalIgnores } from "eslint/config"; // tools to set up ESLint (the code checker)
import nextVitals from "eslint-config-next/core-web-vitals"; // Next.js's recommended code rules
import nextTs from "eslint-config-next/typescript"; // extra rules for TypeScript

const eslintConfig = defineConfig([ // our ESLint settings
  ...nextVitals, // use the Next.js rules
  ...nextTs, // use the TypeScript rules
  // folders and files the checker should skip
  globalIgnores([ // list of things to ignore
    ".next/**", // build output
    "out/**", // exported site
    "build/**", // build folder
    "next-env.d.ts", // auto-made Next.js file
  ]), // end of ignore list
]); // end of settings

export default eslintConfig; // share the settings with ESLint
