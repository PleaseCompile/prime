import type { ThemeType, Theme } from '@/types/theme';
import { Palette } from 'lucide-react';

interface ThemeSelectorProps {
  currentTheme: ThemeType;
  theme: Theme;
  onThemeChange: (theme: ThemeType) => void;
}

export function ThemeSelector({ currentTheme, theme, onThemeChange }: ThemeSelectorProps) {
  const themes: ThemeType[] = ['classic', 'neon', 'pastel'];
  
  const themeLabels: Record<ThemeType, { name: string; nameTh: string; preview: string }> = {
    classic: { name: 'Classic', nameTh: 'คลาสสิก', preview: '#D4A574' },
    neon: { name: 'Neon', nameTh: 'นีออน', preview: '#FF006E' },
    pastel: { name: 'Pastel', nameTh: 'พาสเทล', preview: '#FFB7B2' }
  };

  return (
    <div 
      className="rounded-lg p-3"
      style={{
        background: theme.colors.cardBg,
        border: `3px solid ${theme.colors.cardBorder}`,
        boxShadow: `3px 3px 0 ${theme.colors.cardShadow}`
      }}
    >
      <div className="flex items-center gap-2 mb-2">
        <Palette className="w-4 h-4" style={{ color: theme.colors.accentPrimary }} />
        <span className="text-xs font-bold" style={{ color: theme.colors.textSecondary }}>
          ธีมสี
        </span>
      </div>
      
      <div className="flex gap-2">
        {themes.map((t) => (
          <button
            key={t}
            onClick={() => onThemeChange(t)}
            className="flex-1 py-2 px-1 rounded text-xs font-bold transition-all"
            style={{
              background: currentTheme === t ? themeLabels[t].preview : theme.colors.bgSecondary,
              color: currentTheme === t ? '#FFFFFF' : theme.colors.textSecondary,
              border: `2px solid ${currentTheme === t ? themeLabels[t].preview : theme.colors.cardBorder}`,
              boxShadow: currentTheme === t ? 'none' : `2px 2px 0 ${theme.colors.cardShadow}`,
              transform: currentTheme === t ? 'translateY(2px)' : 'none'
            }}
          >
            {themeLabels[t].nameTh}
          </button>
        ))}
      </div>
    </div>
  );
}
