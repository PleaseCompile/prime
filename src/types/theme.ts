// Pixel Art Theme System

export type ThemeType = 'classic' | 'neon' | 'pastel';

export interface Theme {
  id: ThemeType;
  name: string;
  nameTh: string;
  colors: {
    // Backgrounds
    bgPrimary: string;
    bgSecondary: string;
    bgGradient: string;
    
    // Cards
    cardBg: string;
    cardBorder: string;
    cardShadow: string;
    
    // Text
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    
    // Accents
    accentPrimary: string;
    accentSecondary: string;
    accentShadow: string;
    
    // Stats
    statEconomy: string;
    statQuality: string;
    statEnvironment: string;
    statInequality: string;
    statStability: string;
    
    // UI
    buttonPrimary: string;
    buttonShadow: string;
    badgeBg: string;
    badgeText: string;
    
    // States
    success: string;
    warning: string;
    danger: string;
    info: string;
  };
}

export const THEMES: Record<ThemeType, Theme> = {
  classic: {
    id: 'classic',
    name: 'Classic',
    nameTh: 'คลาสสิก',
    colors: {
      bgPrimary: '#2C2416',
      bgSecondary: '#3D3220',
      bgGradient: 'linear-gradient(135deg, #2C2416 0%, #3D3220 50%, #4A3D28 100%)',
      
      cardBg: '#F5E6C8',
      cardBorder: '#8B7355',
      cardShadow: '#1A1510',
      
      textPrimary: '#3D3220',
      textSecondary: '#5D4E37',
      textMuted: '#8B7355',
      
      accentPrimary: '#D4A574',
      accentSecondary: '#C49464',
      accentShadow: '#8B6914',
      
      statEconomy: '#E6C875',
      statQuality: '#E07A5F',
      statEnvironment: '#81B29A',
      statInequality: '#9B7B9B',
      statStability: '#6B8E9F',
      
      buttonPrimary: '#D4A574',
      buttonShadow: '#8B6914',
      badgeBg: '#E6C875',
      badgeText: '#3D3220',
      
      success: '#81B29A',
      warning: '#F2CC8F',
      danger: '#E07A5F',
      info: '#6B8E9F'
    }
  },
  
  neon: {
    id: 'neon',
    name: 'Neon',
    nameTh: 'นีออน',
    colors: {
      bgPrimary: '#0D0221',
      bgSecondary: '#1A0B2E',
      bgGradient: 'linear-gradient(135deg, #0D0221 0%, #1A0B2E 50%, #261447 100%)',
      
      cardBg: '#1A0B2E',
      cardBorder: '#FF006E',
      cardShadow: '#FF006E',
      
      textPrimary: '#FFFFFF',
      textSecondary: '#B8B8D1',
      textMuted: '#7B6B8D',
      
      accentPrimary: '#FF006E',
      accentSecondary: '#8338EC',
      accentShadow: '#FF006E',
      
      statEconomy: '#FFBE0B',
      statQuality: '#FB5607',
      statEnvironment: '#06FFA5',
      statInequality: '#FF006E',
      statStability: '#3A86FF',
      
      buttonPrimary: '#FF006E',
      buttonShadow: '#8338EC',
      badgeBg: '#FF006E',
      badgeText: '#FFFFFF',
      
      success: '#06FFA5',
      warning: '#FFBE0B',
      danger: '#FF006E',
      info: '#3A86FF'
    }
  },
  
  pastel: {
    id: 'pastel',
    name: 'Pastel',
    nameTh: 'พาสเทล',
    colors: {
      bgPrimary: '#FFF5F5',
      bgSecondary: '#FFE4E1',
      bgGradient: 'linear-gradient(135deg, #FFF5F5 0%, #FFE4E1 50%, #F0E6EF 100%)',
      
      cardBg: '#FFFFFF',
      cardBorder: '#FFB7B2',
      cardShadow: '#E8D5D5',
      
      textPrimary: '#6B5B73',
      textSecondary: '#8B7B93',
      textMuted: '#A99BA3',
      
      accentPrimary: '#FFB7B2',
      accentSecondary: '#FFDAC1',
      accentShadow: '#E2F0CB',
      
      statEconomy: '#FFEAA7',
      statQuality: '#FFB7B2',
      statEnvironment: '#B5EAD7',
      statInequality: '#C7CEEA',
      statStability: '#A2D2FF',
      
      buttonPrimary: '#FFB7B2',
      buttonShadow: '#FF9AA2',
      badgeBg: '#FFB7B2',
      badgeText: '#6B5B73',
      
      success: '#B5EAD7',
      warning: '#FFEAA7',
      danger: '#FFB7B2',
      info: '#A2D2FF'
    }
  }
};

export const DEFAULT_THEME: ThemeType = 'classic';
