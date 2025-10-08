
import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./pages/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { csulagold: "#FDB515", csulablack: "#000000" },
      backgroundImage: { "gold-radial": "radial-gradient(50% 50% at 50% 0%, rgba(253,181,21,0.18), rgba(0,0,0,0))" }
    }
  },
  plugins: [],
};
export default config;
