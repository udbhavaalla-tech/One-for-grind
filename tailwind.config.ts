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
        background: "#080b1b",
        surface: "#101631",
        primary: {
          DEFAULT: "#00f2ff",
          foreground: "#07101c",
          muted: "#1aa6b3",
        },
        secondary: {
          DEFAULT: "#ff4fd8",
          foreground: "#16071c",
          muted: "#bf35a2",
        },
        border: "#2c4070",
        muted: {
          DEFAULT: "#93a7c9",
          foreground: "#d5e2ff",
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
