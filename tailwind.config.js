module.exports = {
  important: false,
  content: [
    'src/views/**/*.twig',
    'src/assets/js/**/*.js'
  ],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: '16px',
      screens: { '2xl': '1280px' }
    },
    fontFamily: {
      sans: ['Readex Pro', 'sans-serif'],
      primary: ['Readex Pro', 'sans-serif']
    },
    extend: {
      colors: {
        ink: '#0D0F12',
        graphite: '#1C1F23',
        mist: '#E8E8EB',
        canvas: '#F8F9F7',
        lime: '#A3FF12',
        primary: 'var(--color-primary)',
        'primary-dark': 'var(--color-primary-dark)',
        'primary-light': 'var(--color-primary-light)',
        'primary-reverse': 'var(--color-primary-reverse)'
      },
      borderRadius: {
        card: '18px',
        control: '14px',
        pill: '999px'
      },
      boxShadow: {
        soft: '0 12px 36px rgba(13, 15, 18, .08)',
        lift: '0 18px 60px rgba(13, 15, 18, .14)'
      },
      screens: {
        xxs: '380px',
        xs: '480px'
      }
    }
  },
  corePlugins: { outline: false },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/line-clamp')]
};
