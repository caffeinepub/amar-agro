/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "oklch(var(--border) / <alpha-value>)",
        input: "oklch(var(--input) / <alpha-value>)",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Amar Agro Brand Colors
        "forest-green": {
          DEFAULT: "oklch(0.42 0.12 145)",
          50: "oklch(0.96 0.02 145)",
          100: "oklch(0.90 0.05 145)",
          200: "oklch(0.80 0.08 145)",
          300: "oklch(0.68 0.10 145)",
          400: "oklch(0.55 0.12 145)",
          500: "oklch(0.42 0.12 145)",
          600: "oklch(0.35 0.11 145)",
          700: "oklch(0.28 0.09 145)",
          800: "oklch(0.22 0.07 145)",
          900: "oklch(0.16 0.05 145)",
        },
        "golden-wheat": {
          DEFAULT: "oklch(0.82 0.12 80)",
          50: "oklch(0.97 0.02 80)",
          100: "oklch(0.93 0.05 80)",
          200: "oklch(0.88 0.08 80)",
          300: "oklch(0.85 0.10 80)",
          400: "oklch(0.82 0.12 80)",
          500: "oklch(0.75 0.13 80)",
          600: "oklch(0.65 0.13 80)",
          700: "oklch(0.52 0.12 80)",
          800: "oklch(0.40 0.10 80)",
          900: "oklch(0.28 0.07 80)",
        },
        "warm-cream": "oklch(0.97 0.01 90)",
        "near-black": "oklch(0.18 0.02 60)",
      },
      fontFamily: {
        heading: ["Playfair Display", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        card: "0 2px 8px oklch(0.18 0.02 60 / 0.08), 0 1px 3px oklch(0.18 0.02 60 / 0.06)",
        "card-hover": "0 8px 24px oklch(0.18 0.02 60 / 0.12), 0 4px 8px oklch(0.18 0.02 60 / 0.08)",
        premium: "0 20px 60px oklch(0.18 0.02 60 / 0.15), 0 8px 20px oklch(0.18 0.02 60 / 0.10)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-right": {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "slide-in-right": "slide-in-right 0.3s ease-out",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/typography"),
  ],
};
