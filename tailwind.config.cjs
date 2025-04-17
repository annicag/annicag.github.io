/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
	  './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
	],
	theme: {
	  extend: {
		fontFamily: {
		  display: ['Doto', 'sans-serif'], // Doto for large text
		  sans: ['Prompt', 'sans-serif'],  // Prompt for body text
		},
	  },
	},
	plugins: [
	  require('@tailwindcss/typography'),
	  require('daisyui'),
	  function ({ addComponents }) {
		// Create custom font utilities for text-3xl, text-4xl, and text-5xl
		addComponents({
		   body: {
				// color: 'oklch(var(--a))', // Apply Prompt to p text
		 },
		  '.text-3xl': {
			// color: 'oklch(var(--bc))',
			fontFamily: 'Kanit, sans-serif', // Apply Doto to 3xl text
		 },
		  '.text-4xl': {
			// color: 'oklch(var(--bc))',
			fontFamily: 'Kanit, sans-serif', // Apply Doto to 4xl text
		  },
		  '.text-5xl': {
			// color: 'oklch(var(--bc))',
			fontFamily: 'Sixtyfour, sans-serif', // Apply Doto to 5xl text
		  },
		  '.text-6xl': {
			// color: 'oklch(var(--bc))',
			fontFamily: 'Sixtyfour, sans-serif', // Apply Doto to 6xl text
		  },
		});
	  },
	],
	daisyui: {
	  themes: light --default, dark --prefersdark;
	  themes: light --default;
	  name: "silk";
	  logs: false,
	},
  }
  