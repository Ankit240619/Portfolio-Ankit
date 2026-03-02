import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0B0F19",
                surface: "#111827",
                "surface-light": "#1F2937",
                border: "#1E293B",
                "border-light": "#334155",
                accent: {
                    blue: "#3B82F6",
                    purple: "#8B5CF6",
                    teal: "#14B8A6",
                    cyan: "#06B6D4",
                },
                "text-primary": "#F1F5F9",
                "text-secondary": "#94A3B8",
                "text-muted": "#64748B",
            },
            fontFamily: {
                sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
                mono: ["JetBrains Mono", "Fira Code", "monospace"],
            },
            borderRadius: {
                "2xl": "1rem",
                "3xl": "1.5rem",
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-accent":
                    "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 50%, #14B8A6 100%)",
                "gradient-subtle":
                    "linear-gradient(135deg, rgba(59,130,246,0.1) 0%, rgba(139,92,246,0.1) 50%, rgba(20,184,166,0.1) 100%)",
            },
            animation: {
                "fade-in": "fadeIn 0.6s ease-out forwards",
                "slide-up": "slideUp 0.6s ease-out forwards",
                glow: "glow 2s ease-in-out infinite alternate",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                slideUp: {
                    "0%": { opacity: "0", transform: "translateY(20px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                glow: {
                    "0%": { boxShadow: "0 0 5px rgba(59,130,246,0.2)" },
                    "100%": { boxShadow: "0 0 20px rgba(139,92,246,0.4)" },
                },
            },
        },
    },
    plugins: [],
};
export default config;
