import { createTheme } from '@mui/material/styles';

export const dashboardTheme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
    },
    success: {
      main: '#2e7d32',
    },
    info: {
      main: '#0288d1',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    // Taille de base augmentée pour tous les textes
    fontSize: 18, // Défaut: 14
    
    // Titres principaux
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
    },
    h2: {
      fontSize: '2.2rem',
      fontWeight: 600,
    },
    h3: {
      fontSize: '1.8rem',
      fontWeight: 600,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
    },
    h5: {
      fontSize: '1.3rem',
      fontWeight: 500,
    },
    h6: {
      fontSize: '1.4rem',
      fontWeight: 500,
    },
    
    // Corps de texte
    body1: {
      fontSize: '1.1rem',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '1rem',
      lineHeight: 1.4,
    },
    
    // Boutons
    button: {
      fontSize: '1rem',
      fontWeight: 500,
      textTransform: 'none',
    },
    
    // Captions et légendes
    caption: {
      fontSize: '0.95rem',
    },
    
    // Overline
    overline: {
      fontSize: '0.9rem',
      fontWeight: 500,
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        },
      },
    },
    
    // Typography - assurance que tous les textes utilisent le theme
    MuiTypography: {
      defaultProps: {
        variantMapping: {
          h1: 'h1',
          h2: 'h2',
          h3: 'h3',
          h4: 'h4',
          h5: 'h5',
          h6: 'h6',
          body1: 'p',
          body2: 'p',
        },
      },
    },
    
    // Tableaux - en-têtes et cellules plus grands
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontSize: '1.1rem',
          fontWeight: 600,
          padding: '16px',
        },
        body: {
          fontSize: '1rem',
          padding: '12px 16px',
        },
      },
    },
    
    // En-têtes de cartes
    MuiCardHeader: {
      styleOverrides: {
        title: {
          fontSize: '1.3rem',
          fontWeight: 600,
        },
        subheader: {
          fontSize: '1.1rem',
        },
      },
    },
    
    // Contenu de cartes
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '24px',
          '&:last-child': {
            paddingBottom: '24px',
          },
        },
      },
    },
    
    // Inputs et formulaires
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontSize: '1.0rem',
          transform: 'translate(14px, 16px) scale(1)',
          '&.MuiInputLabel-shrink': {
            transform: 'translate(14px, -6px) scale(0.85)',
          },
        },
      },
    },
    
    MuiOutlinedInput: {
      styleOverrides: {
        input: {
          fontSize: '1.1rem',
          padding: '12px 14px',
        },
        root: {
          '& .MuiOutlinedInput-notchedOutline': {
            borderWidth: '2px',
          },
        },
      },
    },
    
    MuiInputBase: {
      styleOverrides: {
        input: {
          fontSize: '1.1rem',
        },
      },
    },
    
    // Boutons
    MuiButton: {
      styleOverrides: {
        root: {
          fontSize: '1rem',
          fontWeight: 500,
          padding: '8px 22px',
          borderRadius: 8,
        },
        contained: {
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          },
        },
      },
    },
    
    // Tabs - pour la navigation du dashboard
    MuiTab: {
      styleOverrides: {
        root: {
          fontSize: '1.2rem',
          fontWeight: 500,
          minWidth: 120,
          minHeight: 60,
          padding: '12px 24px',
        },
      },
    },
    
    // Alertes et notifications
    MuiAlert: {
      styleOverrides: {
        root: {
          fontSize: '1rem',
        },
        title: {
          fontSize: '1.1rem',
          fontWeight: 600,
        },
      },
    },
    
    // Tooltips
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontSize: '0.95rem',
          padding: '8px 12px',
        },
      },
    },
    
    // Chips
    MuiChip: {
      styleOverrides: {
        label: {
          fontSize: '0.95rem',
          fontWeight: 500,
        },
      },
    },
    
    // Menu déroulants
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: '1rem',
          padding: '10px 16px',
        },
      },
    },
    
    // Select
    MuiSelect: {
      styleOverrides: {
        select: {
          fontSize: '1.1rem',
        },
      },
    },
  },
});