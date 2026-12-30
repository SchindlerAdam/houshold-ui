import { createTheme } from '@mui/material/styles'

const FONT_STACK =
  "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"

const INK = '#1f2340'
const BORDER = 'rgba(31, 35, 64, 0.08)'

export const ACCENT_GRADIENT = 'linear-gradient(135deg, #6366f1 0%, #4f46e5 50%, #0d9488 135%)'

export const gradientText = {
  background: 'linear-gradient(120deg, #312e81 0%, #4f46e5 50%, #0d9488 110%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  color: 'transparent',
}

export const UI = {
  BORDER,
  HOVER: 'rgba(99, 102, 241, 0.07)',
  SELECTED: 'rgba(99, 102, 241, 0.12)',
  DANGER: '#e11d48',
  DANGER_BG: 'rgba(225, 29, 72, 0.08)',
  DANGER_BORDER: 'rgba(225, 29, 72, 0.3)',
}

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6366f1',
      light: '#818cf8',
      dark: '#4338ca',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#0d9488',
      light: '#2dd4bf',
      dark: '#0f766e',
      contrastText: '#ffffff',
    },
    success: { main: '#0d9488' },
    error: { main: '#e11d48' },
    background: {
      default: '#f6f7fc',
      paper: '#ffffff',
    },
    text: {
      primary: INK,
      secondary: '#5d6483',
    },
    divider: BORDER,
  },
  // MUI default; sx `borderRadius: n` means n * 4px.
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: FONT_STACK,
    h4: { fontWeight: 700, letterSpacing: '-0.025em' },
    h5: { fontWeight: 700, letterSpacing: '-0.02em' },
    h6: { fontWeight: 700, letterSpacing: '-0.01em' },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: '0.005em' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        'html, body': { fontFamily: FONT_STACK },
        body: {
          minHeight: '100dvh',
          color: INK,
          backgroundColor: '#f6f7fc',
          backgroundImage: [
            'radial-gradient(55% 45% at 0% 0%, rgba(165, 180, 252, 0.55), transparent 70%)',
            'radial-gradient(45% 40% at 100% 5%, rgba(153, 246, 228, 0.5), transparent 70%)',
            'radial-gradient(50% 45% at 85% 100%, rgba(254, 215, 170, 0.5), transparent 70%)',
            'radial-gradient(45% 40% at 5% 95%, rgba(251, 207, 232, 0.45), transparent 70%)',
          ].join(', '),
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
          '@media (max-width: 899.95px)': { backgroundAttachment: 'scroll' },
          WebkitFontSmoothing: 'antialiased',
        },
        '::selection': { background: 'rgba(99, 102, 241, 0.22)' },
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            transitionDuration: '0.01ms !important',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: 'rgba(255, 255, 255, 0.65)',
          borderBottom: `1px solid ${BORDER}`,
          color: INK,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: { borderRadius: 20 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(255, 255, 255, 0.78)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.9)',
          boxShadow: '0 1px 2px rgba(31, 35, 64, 0.04), 0 18px 40px -18px rgba(49, 46, 129, 0.22)',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          borderRadius: 12,
          transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
          '& fieldset': { borderColor: 'rgba(31, 35, 64, 0.14)' },
          '&:hover fieldset': { borderColor: 'rgba(99, 102, 241, 0.5)' },
          '&.Mui-focused': {
            boxShadow: '0 0 0 4px rgba(99, 102, 241, 0.14)',
          },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 12,
          paddingTop: 10,
          paddingBottom: 10,
          transition: 'transform 0.15s ease, box-shadow 0.2s ease, filter 0.2s ease',
          variants: [
            {
              props: { variant: 'contained', color: 'primary' },
              style: {
                background: ACCENT_GRADIENT,
                color: '#ffffff',
                boxShadow: '0 10px 22px -10px rgba(79, 70, 229, 0.7)',
                '&:hover': {
                  background: ACCENT_GRADIENT,
                  filter: 'brightness(1.08)',
                  transform: 'translateY(-1px)',
                },
                '&:active': { transform: 'translateY(0)' },
                '&.Mui-disabled': {
                  background: 'rgba(99, 102, 241, 0.12)',
                  color: 'rgba(31, 35, 64, 0.38)',
                  boxShadow: 'none',
                },
              },
            },
          ],
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600 },
      },
    },
    MuiAlert: {
      styleOverrides: { root: { borderRadius: 12 } },
    },
    MuiDivider: {
      styleOverrides: { root: { borderColor: BORDER } },
    },
  },
})
