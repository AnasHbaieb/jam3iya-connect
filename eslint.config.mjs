import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts"] },
  ...nextVitals,
  ...nextTs,
  {
    files: ["prisma/**/*.ts", "scripts/**/*.js"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
  {
    // النمط الحالي لجلب البيانات داخل useEffect (غير متزامن) مقصود
    rules: { "react-hooks/set-state-in-effect": "off" },
  },
];

export default eslintConfig;
