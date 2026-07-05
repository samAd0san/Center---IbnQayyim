/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx,mdx}", "./components/**/*.{js,jsx,ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", md: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        // ── Brand ──────────────────────────────────────────────
        // Primary: deep teal-green (sampled from the logo).
        primary: {
          DEFAULT: "#0f5f56",
          50: "#f0f7f5",
          100: "#d9ebe6",
          200: "#b3d7ce",
          300: "#84bcae",
          400: "#4f9a89",
          500: "#2d7d6b",
          600: "#0f5f56",
          700: "#0d4d47",
          800: "#0a423c",
          900: "#08332f",
          950: "#04211e",
          foreground: "#ffffff",
        },
        // Secondary: metallic gold.
        secondary: {
          DEFAULT: "#c39a3b",
          50: "#fbf8ee",
          100: "#f5ecc9",
          200: "#ecd98f",
          300: "#e0c25a",
          400: "#d4af37",
          500: "#c39a3b",
          600: "#a87f2c",
          700: "#866023",
          800: "#6f4e22",
          900: "#5f4220",
          foreground: "#08332f",
        },
        // Tertiary: white / grey neutrals.
        tertiary: {
          DEFAULT: "#f4f6f5",
          dark: "#d9ddda",
          foreground: "#1a2420",
        },
        // ── Semantic ───────────────────────────────────────────
        background: "#ffffff",
        foreground: "#1a2420", // green-tinted charcoal
        surface: "#ffffff",
        cream: "#f7f5ef", // warm off-white for alternating sections
        card: { DEFAULT: "#ffffff", foreground: "#1a2420" },
        muted: { DEFAULT: "#f4f6f5", foreground: "#5b6b66" },
        border: "#e4eae7",
        input: "#e4eae7",
        ring: "#0f5f56",
        ink: "#1a2420",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        arabic: ["var(--font-arabic)", "serif"],
      },
      boxShadow: {
        soft: "0 4px 20px -4px rgba(15, 95, 86, 0.10)",
        card: "0 10px 40px -12px rgba(15, 95, 86, 0.16)",
        "card-hover": "0 20px 60px -12px rgba(15, 95, 86, 0.26)",
        gold: "0 10px 30px -8px rgba(195, 154, 59, 0.35)",
        "3xl": "0px 10px 50px 0px rgba(0, 0, 0, 0.12)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #0f5f56 0%, #0a423c 100%)",
        "gradient-gold": "linear-gradient(135deg, #d4af37 0%, #c39a3b 50%, #a87f2c 100%)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 40s linear infinite",
      },
    },
  },
  plugins: [],
};
