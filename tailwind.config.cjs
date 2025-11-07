/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
	  './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
	],
	theme: {
	  extend: {
		colors: {
			// map the class name to your CSS var
			'base-50': '#fbfaf8',
		},
	    // 1) Font families
	    fontFamily: {
	      display: ['Bitcount Grid Single', 'sans-serif'],
	      sans:    ['Work Sans', 'sans-serif'],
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
      
	    // 3) Keyframes + animation utility
	    keyframes: {
	      fadeIn: {
		'0%':   { opacity: '0' },
		'100%': { opacity: '1' },
	      },
	    },
	    animation: {
	      'fade-in': 'fadeIn 0.5s ease-out forwards',
	    },
	  },
	},
      
	plugins: [
	  require('@tailwindcss/typography'),
	  require('@tailwindcss/aspect-ratio'),
	  require('daisyui'),
      
	  // 4) Custom font-size components
	  function ({ addComponents }) {
	    addComponents({
	      '.text-5xl': { fontFamily: 'Bitcount Grid Single, sans-serif', fontWeight: '500' },
	      '.text-6xl': { fontFamily: 'Bitcount Grid Single, sans-serif', fontWeight: '500' },
	    });
	  },
      
	  // 5) Global base styles for non-prose markup
	  function ({ addBase }) {
	    addBase({
	      'body':               { color: 'var(--neutral-content)' },
	      'h1, h2, h3, h4, h5, h6': { color: 'var(--base-content)' },
	    });
	  },
      
	  // 6) Generate a reusable .fade-in class
	  function ({ addComponents, theme }) {
	    addComponents({
	      '.fade-in': {
		opacity:               '0',
		animationName:         'fadeIn',
		animationDuration:     theme('animation.fade-in').split(' ')[1],  // "0.5s"
		animationTimingFunction: theme('animation.fade-in').split(' ')[2], // "ease-out"
		animationFillMode:     'forwards',
	      },
	    });
	  },
	],
      
	daisyui: {
	  themes: [
	    {
		mytheme: {
		/* backgrounds */
          	'base-50': '#fbfaf8', 
		'base-100': '#f8f6f1ff',
		'base-200': 'hsl(42, 33%, 92%)',
		'base-300': 'hsl(42, 33%, 85%)',

		/* text */
		'base-content':    'hsl(210, 10%, 20%)',
		'neutral-content': 'hsl(210, 10%, 40%)',

		/* accents */
		'primary':         'hsl(231, 15%, 30%)',
		'primary-content': 'hsl(0, 0%, 100%)',
		'secondary':       'hsla(0, 82%, 71%, 1.00)',  
		'secondary-content':'hsl(0, 0%, 100%)',
		'accent':          'hsl(205, 100%, 80%)', 
		'accent-content':  'hsla(0, 0%, 100%, 1.00)',

		'neutral':         'hsl(210, 10%, 60%)',
		'info':            'hsl(205, 100%, 70%)',
		'info-content':    'hsl(0, 0%, 100%)',
		'success':         'hsl(120, 60%, 40%)',
		'success-content': 'hsl(0, 0%, 100%)',
		'warning':         'hsl(45, 100%, 60%)',
		'warning-content': 'hsl(231, 15%, 30%)',
		'error':           'hsl(0, 80%, 60%)',
		'error-content':   'hsl(0, 0%, 100%)',

		/* rounded, borders, animations */
		'--rounded-box':    '1rem',
		'--rounded-btn':    '0.5rem',
		'--rounded-badge':  '0.75rem',
		'--border-btn':     '2px',
		'--animation-btn':  '0.3s',
		'--animation-input':'0.2s',
		'--btn-text-case':  'uppercase',
		'--navbar-padding': '0.5rem',
		'--tab-radius':     '0.25rem',
		},
	    },
	    'light',
	    'dark',
	    'halloween',
	  ],
	  defaultTheme: 'mytheme',
	  darkTheme: 'mytheme',
	  logs: false,
	},
      };
      