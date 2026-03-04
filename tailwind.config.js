/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
            },
            colors: {
                tier: {
                    social: '#34d399',
                    strangers: '#facc15',
                    texting: '#f97316',
                    danger: '#ef4444',
                    hazard: '#dc2626',
                    call: '#a1a1aa',
                    dead: '#b91c1c',
                },
                surface: {
                    DEFAULT: '#111113',
                    raised: '#19191c',
                },
                border: '#232326',
                muted: '#71717a',
            },
        },
    },
    plugins: [],
};
