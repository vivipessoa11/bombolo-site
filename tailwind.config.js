/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./*.{js,ts,jsx,tsx}",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    dark: '#2B1A17',
                    gold: '#C59A3B',
                    cream: '#F6F0E8',
                    text: '#3A2320',
                    pistachio: '#93C572',
                    berry: '#8B2E3E',
                    surface: '#F6F0E8',
                    red: '#691f06',
                    green: '#1B4D3E',
                    brown: '#2C1810',
                    light: '#F6F0E8',
                }
            },
            fontFamily: {
                // Both families include Greek glyphs (Playfair Display and Lato do not).
                sans: ['"Sofia Sans"', 'system-ui', 'sans-serif'],
                serif: ['"Noto Serif Display"', 'Georgia', 'serif'],
            },
            keyframes: {
                slideUp: {
                    from: { opacity: '0', transform: 'translateY(30px)' },
                    to: { opacity: '1', transform: 'translateY(0)' },
                },
                fadeIn: {
                    from: { opacity: '0' },
                    to: { opacity: '1' },
                },
                fadeInUp: {
                    from: { opacity: '0', transform: 'translateY(20px)' },
                    to: { opacity: '1', transform: 'translateY(0)' },
                },
            },
            animation: {
                'slide-up': 'slideUp 0.8s ease-out forwards',
                'fade-in': 'fadeIn 1s ease-out forwards',
                'fade-in-up': 'fadeInUp 0.4s ease-out forwards',
            },
        },
    },
    plugins: [],
}
