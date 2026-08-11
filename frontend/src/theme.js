import { createTheme } from '@mui/material/styles';

// Mirrors src/styles/tokens.css so MUI components (TextField, Button, Card...)
// match the rest of the hand-styled UI instead of using MUI defaults.
const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#08090c',
      paper: '#131419',
    },
    primary: {
      main: '#4c6fff',
      light: '#6483ff',
      dark: '#3c5ae0',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#34d399',
      contrastText: '#08090c',
    },
    error: {
      main: '#f2545b',
    },
    text: {
      primary: '#f5f6f8',
      secondary: '#a6a8b3',
    },
    divider: '#2c2d35',
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#08090c',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: '1.25rem',
          paddingBlock: '0.65rem',
        },
        contained: {
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: '#131419',
        },
        notchedOutline: {
          borderColor: '#2c2d35',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#131419',
          backgroundImage: 'none',
          border: '1px solid #24252c',
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: '#f5f6f8',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

export default theme;
