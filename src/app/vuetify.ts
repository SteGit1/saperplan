import '@mdi/font/css/materialdesignicons.css';
import 'vuetify/styles';
import { createVuetify } from 'vuetify';

export default createVuetify({
  theme: {
    defaultTheme: 'saperLight',
    themes: {
      saperLight: {
        dark: false,
        colors: {
          background: '#f4f7fb',
          surface: '#ffffff',
          primary: '#1f62d1',
          secondary: '#253247',
          success: '#1f9d55',
          warning: '#e5a100',
          error: '#d92d20',
          info: '#0ea5e9',
        },
      },
    },
  },
  defaults: {
    VBtn: {
      rounded: 'md',
      elevation: 0,
    },
    VCard: {
      rounded: 'lg',
      elevation: 0,
    },
    VTextField: {
      variant: 'outlined',
      density: 'comfortable',
    },
    VSelect: {
      variant: 'outlined',
      density: 'comfortable',
    },
    VTextarea: {
      variant: 'outlined',
      density: 'comfortable',
    },
  },
});
