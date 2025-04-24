/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
	  './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
	],
	theme: {
	  extend: {
	    // 1) Font families
	    fontFamily: {
	      display: ['Doto', 'sans-serif'],
	      sans:    ['Prompt', 'sans-serif'],
	    },
      
	    // 2) Typography plugin override
	    typography: ({ theme }) => ({
	      DEFAULT: {
		css: {
		  color: 'var(--neutral-content)',
      
		  a: {
		    color: 'var(--primary)',
		    '&:hover': { color: 'var(--primary-content)' },
		  },
      
		  h1: { color: 'var(--base-content)' },
		  h2: { color: 'var(--base-content)' },
		  h3: { color: 'var(--base-content)' },
		  h4: { color: 'var(--base-content)' },
		  h5: { color: 'var(--base-content)' },
		  h6: { color: 'var(--base-content)' },
      
		  'blockquote p': { color: 'var(--neutral-content)' },
		},
	      },
	    }),
	  },
	},
      
	plugins: [
	  require('@tailwindcss/typography'),
	  require('@tailwindcss/aspect-ratio'),
	  require('daisyui'),
      
	  // 3) Custom font-size components
	  function ({ addComponents }) {
	    addComponents({
	      '.text-5xl': { fontFamily: 'Doto, sans-serif', fontWeight: '800' },
	      '.text-6xl': { fontFamily: 'Doto, sans-serif', fontWeight: '800' },
	    });
	  },
      
	  // 4) Global base styles for non-prose markup
	  function ({ addBase }) {
	    addBase({
	      'body': { color: 'var(--neutral-content)' },
	      'h1, h2, h3, h4, h5, h6': { color: 'var(--base-content)' },
	    });
	  },
	],
      
	daisyui: {
	  themes: [
	    {
	      mytheme: {
		/* backgrounds */
		'base-100': 'hsl(60, 100%, 98%)',   // very pale lemon
		'base-200': 'hsl(90, 50%, 95%)',    // pastel mint
		'base-300': 'hsl(90, 50%, 85%)',    // soft mint
      
		/* text */
		'base-content':    'hsl(210, 10%, 20%)',
		'neutral-content': 'hsl(210, 10%, 40%)',
      
		/* accents */
		'primary':         'hsl(100, 60%, 65%)',  // mild spring green
		'primary-content': 'hsl(0, 0%, 100%)',
		'secondary':       'hsl(80, 70%, 75%)',   // light chartreuse
		'secondary-content':'hsl(0, 0%, 100%)',
		'accent':          'hsl(50, 100%, 70%)',  // soft buttercup yellow
		'accent-content':  'hsl(210, 10%, 20%)',
      
		'neutral':         'hsl(210, 10%, 60%)',
		'info':            'hsl(200, 70%, 50%)',
		'info-content':    'hsl(0, 0%, 100%)',
		'success':         'hsl(120, 60%, 40%)',
		'success-content': 'hsl(0, 0%, 100%)',
		'warning':         'hsl(45, 100%, 60%)',
		'warning-content': 'hsl(210, 10%, 20%)',
		'error':           'hsl(0, 80%, 60%)',
		'error-content':   'hsl(0, 0%, 100%)',
      
		/* rounded corners, borders, animations */
		'--rounded-box':    '1rem',
		'--rounded-btn':    '0.5rem',
		'--rounded-badge':  '0.75rem',
		'--border-btn':     '2px',
		'--animation-btn':  '0.3s',
		'--animation-input':'0.2s',
		'--btn-text-case':  'uppercase',
		'--navbar-padding':'0.5rem',
		'--tab-radius':     '0.25rem',
	      },
	    },
	    'light',
	    'dark',
	    'halloween',
	  ],
	  defaultTheme: 'mytheme',
	  darkTheme: 'dark',
	  logs: false,
	},
      };
      