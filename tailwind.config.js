/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#F5F3EE', // Off-white
                primary: '#E8E4DD', // Paper
                accent: '#4B4642', // Dark Stone Shadow
                dark: '#111111', // Black
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
                mono: ['Fira Code', 'monospace']
            }
        },
    },
    plugins: [],
}
