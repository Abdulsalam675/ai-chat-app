import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";

export default [
  // 1. Apply recommended JS rules
  js.configs.recommended,

  // 2. Apply recommended React rules
  pluginReact.configs.flat.recommended,

  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.es2021,
      },
    },
    // 3. Set your custom rule severities
    rules: {
      // This creates the YELLOW underline for undefined variables
      "no-undef": "warn",

      // Optional: This creates a YELLOW underline for unused variables
      "no-unused-vars": "warn",

      // If you are using React 17+, you don't need to import React in every file
      "react/react-in-jsx-scope": "off",
    },
  },
];
