// Theme configuration — single source of truth for the entire design system
// Edit this file to change colors, typography, spacing across the whole app.

export const theme = {
  colors: {
    // Primary
    primary: '#00d4ff',
    primaryLight: '#33ddff',
    primaryDark: '#00a3cc',
    secondary: '#0f172a',

    // Brand
    freshnaps: '#22c55e',
    freshnapsLight: '#4ade80',
    royalMarwadi: '#7c3aed',
    royalMarwadiLight: '#a78bfa',

    // Surfaces (Dark Mode)
    background: '#0a0f1c',
    card: '#111827',
    elevated: '#1e293b',
    hover: '#1e2a3a',

    // Surfaces (Light Mode)
    backgroundLight: '#ffffff',
    cardLight: '#f8fafc',
    elevatedLight: '#f1f5f9',

    // Text (Dark)
    textPrimary: '#f1f5f9',
    textSecondary: '#94a3b8',
    textMuted: '#64748b',

    // Text (Light)
    textDarkPrimary: '#0f172a',
    textDarkSecondary: '#475569',

    // Borders
    borderDark: '#1e293b',
    borderLight: '#e2e8f0',

    // Status
    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },

  typography: {
    fontFamily: {
      sans: "'Inter', ui-sans-serif, system-ui, sans-serif",
      display: "'Outfit', ui-sans-serif, system-ui, sans-serif",
      mono: "'JetBrains Mono', ui-monospace, monospace",
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '3.75rem',
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    },
  },

  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    '3xl': '64px',
  },

  radius: {
    xs: '4px',
    sm: '6px',
    md: '10px',
    lg: '16px',
    xl: '24px',
    full: '9999px',
  },

  shadows: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.3)',
    md: '0 4px 6px rgba(0, 0, 0, 0.3)',
    lg: '0 10px 15px rgba(0, 0, 0, 0.3)',
    xl: '0 20px 25px rgba(0, 0, 0, 0.3)',
    glow: '0 0 15px rgba(0, 212, 255, 0.3)',
    glowFreshnaps: '0 0 15px rgba(34, 197, 94, 0.3)',
    glowRoyal: '0 0 15px rgba(124, 58, 237, 0.3)',
  },

  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },

  transitions: {
    fast: '150ms ease',
    normal: '300ms ease',
    slow: '500ms ease',
  },
};

// Helper to get brand-specific color
export const getBrandColor = (brandSlug) => {
  if (brandSlug === 'freshnaps') return theme.colors.freshnaps;
  if (brandSlug === 'royal-marwadi') return theme.colors.royalMarwadi;
  return theme.colors.primary;
};

export default theme;
