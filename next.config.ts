import type { NextConfig } from "next"; // the type for Next.js settings

const nextConfig: NextConfig = { // our Next.js settings
  turbopack: { // settings for Turbopack (the tool that builds the app)
    rules: { // special rules for some file types
      "*.css": { // for CSS files
        loaders: ["@tailwindcss/turbopack"], // run them through Tailwind
        as: "*.css", // and treat the result as CSS
      }, // end of CSS rule
    }, // end of rules
  }, // end of turbopack
}; // end of settings

export default nextConfig; // share the settings with Next.js
