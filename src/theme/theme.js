export const Theme = {
  colors: {
    background: '#07070E',
    surface: '#0F0F1E',
    surfaceSecondary: '#16162F',
    glassBg: 'rgba(26, 26, 46, 0.6)',
    glassBorder: 'rgba(255, 255, 255, 0.07)',
    glassBorderActive: 'rgba(139, 92, 246, 0.5)',
    primary: '#8B5CF6', // Purple
    secondary: '#3B82F6', // Blue
    accent: '#10B981', // Green for healthy connections
    warning: '#F59E0B', // Yellow/Orange for moderate risks
    danger: '#EF4444', // Red for critical knowledge risks
    text: '#F8FAFC',
    textMuted: '#94A3B8',
    textDim: '#64748B',
    white: '#FFFFFF',
    gradients: {
      accent: ['#8B5CF6', '#3B82F6'],
      card: ['rgba(30, 30, 60, 0.45)', 'rgba(18, 18, 38, 0.45)'],
      danger: ['#EF4444', '#B91C1C'],
      bg: ['#07070E', '#12122A'],
      glow: ['rgba(139, 92, 246, 0.15)', 'rgba(3B82F6, 0.15)']
    }
  },
  roundness: {
    small: 8,
    medium: 12,
    large: 18,
    full: 9999
  },
  typography: {
    fontFamily: 'System',
    sizes: {
      xs: 11,
      sm: 13,
      base: 15,
      md: 17,
      lg: 20,
      xl: 24,
      xxl: 32
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700'
    }
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32
  }
};
