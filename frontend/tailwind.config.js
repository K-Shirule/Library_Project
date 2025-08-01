/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
 
    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'myPurple' : '#5370fb',
        'myBlue' : '#10afbc',
        'BG' : '#f5f7a9',
      },
      fontFamily: {
        'quicksand' : ["Quicksand", "sans-serif"],
        'exo' : ["Exo 2", "sans-serif"],
      }
    },
  },
  plugins: [],
}

