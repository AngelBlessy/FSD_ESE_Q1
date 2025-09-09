import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import nodePlugin from "eslint-plugin-node";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist", "node_modules", "build", "coverage"]),

  // Base configuration for all JavaScript files
  {
    files: ["**/*.{js,jsx}"],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: 2020,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
      },
    },
    rules: {
      "no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z_]" }],
      "no-console": "warn",
      "prefer-const": "error",
      "no-var": "error",
    },
  },

  // React frontend configuration
  {
    files: [
      "src/**/*.{js,jsx}",
      "client/**/*.{js,jsx}",
      "frontend/**/*.{js,jsx}",
    ],
    extends: [
      reactHooks.configs["recommended-latest"],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    rules: {
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },

  // Node.js Express server configuration
  {
    files: [
      "server/**/*.js",
      "backend/**/*.js",
      "api/**/*.js",
      "app.js",
      "server.js",
      "index.js",
    ],
    extends: [nodePlugin.configs.recommended],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.es2021,
      },
    },
    rules: {
      "no-console": "off", // Allow console.log in server code
      "node/no-unpublished-require": "off",
      "node/no-missing-require": "error",
      "node/no-extraneous-require": "error",
      "node/prefer-global/process": "error",
      "node/prefer-global/buffer": "error",
      "node/no-deprecated-api": "warn",
      "node/exports-style": ["error", "module.exports"],
      "node/file-extension-in-import": [
        "error",
        "always",
        {
          ".js": "never",
          ".json": "never",
        },
      ],
    },
  },

  // Configuration files
  {
    files: ["*.config.{js,mjs}", "config/**/*.js"],
    languageOptions: {
      globals: globals.node,
    },
    rules: {
      "no-console": "off",
    },
  },

  // Test files
  {
    files: ["**/*.test.{js,jsx}", "**/*.spec.{js,jsx}", "tests/**/*.{js,jsx}"],
    languageOptions: {
      globals: {
        ...globals.jest,
        ...globals.mocha,
      },
    },
    rules: {
      "no-console": "off",
    },
  },
]);
