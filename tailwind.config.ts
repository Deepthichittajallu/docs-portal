import type { Config } from "tailwindcss";
import typography from '@tailwindcss/typography';

const config: Config = {
    darkMode: "class",
    content: [
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                border: "var(--border)",
            },
            typography: {
                DEFAULT: {
                    css: {
                        maxWidth: '100ch', // Prevent too wide text
                    }
                }
            }
        },
    },
    plugins: [
        typography,
    ],
};
export default config;
