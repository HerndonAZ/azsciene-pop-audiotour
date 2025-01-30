import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./ui/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./styles/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        
      },
      fontFamily: { 
        "BG15Regular": ["BG15Regular", "sans-serif"],
        "BG35Regular": ["BG35Regular", "sans-serif"],
        "BG79Regular": ["BG79Regular", "sans-serif"],

        // "BG15Bold": ["BG15Bold", "sans-serif"],
        // "BG15Italic": ["BG15Italic", "sans-serif"],
        // "BG15BoldItalic": ["BG15BoldItalic", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
