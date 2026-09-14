import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        surface: "#121212",
        primary: {
          DEFAULT: "#00f2ff",
          foreground: "#0a0a0a",
          muted: "#00a8b3",
        },
        secondary: {
          DEFAULT: "#39ff14",
          foreground: "#0a0a0a",
          muted: "#2bc40d",
        },
        border: "#262626",
        muted: {
          DEFAULT: "#9ca3af",
          foreground: "#d1d5db",
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
export default config;
