import { createTheme } from '@mui/material/styles'

const FONT_STACK =
  "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#818cf8',
      light: '#a5b4fc',
      dark: '#4f46e5',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#2dd4bf',
      light: '#5eead4',
      dark: '#0d9488',
      contrastText: '#06202a',
    },
    success: {
      main: '#2dd4bf',
    },
    background: {
      default: '#0b1024',
      paper: '#121b38',
    },
    text: {
      primary: '#f1f5ff',
      secondary: '#9fb0d4',
    },
    divider: 'rgba(129, 140, 248, 0.18)',
  },
  shape: {
    borderRadius: 18,
  },
  typography: {
    fontFamily: FONT_STACK,
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        'html, body': {
          fontFamily: FONT_STACK,
        },
        body: {
          minHeight: '100vh',
          backgroundColor: '#0b1024',
          backgroundImage: [
            'radial-gradient(circle at 12% 14%, rgba(129, 140, 248, 0.28), transparent 42%)',
            'radial-gradient(circle at 86% 18%, rgba(45, 212, 191, 0.22), transparent 40%)',
            'radial-gradient(circle at 55% 92%, rgba(99, 102, 241, 0.18), transparent 48%)',
          ].join(', '),
          backgroundAttachment: 'fixed',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage:
            'linear-gradient(90deg, rgba(15, 23, 52, 0.86) 0%, rgba(18, 30, 62, 0.82) 55%, rgba(15, 42, 56, 0.84) 100%)',
          borderBottom: '1px solid rgba(129, 140, 248, 0.2)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage:
            'linear-gradient(160deg, rgba(24, 35, 70, 0.84) 0%, rgba(15, 23, 48, 0.88) 65%, rgba(14, 36, 52, 0.82) 100%)',
          backdropFilter: 'blur(18px)',
          border: '1px solid rgba(129, 140, 248, 0.22)',
          boxShadow: '0 22px 54px rgba(5, 9, 24, 0.45)',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(10, 15, 34, 0.68)',
          borderRadius: 14,
          transition: 'box-shadow 0.2s ease, border-color 0.2s ease',
          '& fieldset': {
            borderColor: 'rgba(129, 140, 248, 0.26)',
          },
          '&:hover fieldset': {
            borderColor: 'rgba(45, 212, 191, 0.55)',
          },
          '&.Mui-focused': {
            backgroundColor: 'rgba(10, 15, 34, 0.92)',
            boxShadow: '0 0 0 3px rgba(129, 140, 248, 0.22), 0 0 0 6px rgba(45, 212, 191, 0.1)',
          },
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 14,
          paddingTop: 11,
          paddingBottom: 11,
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #818cf8 0%, #6366f1 52%, #2dd4bf 135%)',
          color: '#ffffff',
          boxShadow: '0 10px 26px rgba(99, 102, 241, 0.32)',
          '&:hover': {
            background: 'linear-gradient(135deg, #a5b4fc 0%, #818cf8 50%, #5eead4 135%)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(45, 212, 191, 0.35)',
        },
      },
    },
  },
})