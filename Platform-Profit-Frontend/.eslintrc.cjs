module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh'],
  rules: {
    "no-mixed-spaces-and-tabs": "off",
    "no-empty-pattern": "warn",
    "no-mixed-spaces-and-tabs": "warn",
    // "no-unused-vars": "warn",
    "@typescript-eslint/no-unused-vars": "warn",
    "@typescript-eslint/no-explicit-any": "warn",
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    "no-restricted-imports": [
      "error",
      {
        "patterns": ["@/modules/*/*"]
      }
    ],
    "prefer-const": "warn",
    "react-hooks/rules-of-hooks": "error",
  },
}
