/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // Add the paths to all of your template files here
    // where you use Tailwind classes.
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html", // If you have an index.html
  ],
  theme: {
    extend: {
      // Add your customizations here
    },
  },
  plugins: [],
};
