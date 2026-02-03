import type { LucideIcon } from 'lucide-react';
import type { Theme } from '@/types/theme';

interface StatusBarProps {
  label: string;
  icon: LucideIcon;
  value: number;
  feedback?: { stat: string; value: number } | null;
  statKey: string;
  iconColor: string;
  theme: Theme;
  isNeon: boolean;
}

export function StatusBar({ label, icon: Icon, value, feedback, statKey, iconColor, theme, isNeon }: StatusBarProps) {
  const isLow = value <= 20;
  const isHigh = value >= 80;
  
  const hasFeedback = feedback?.stat === statKey;
  const feedbackValue = hasFeedback ? feedback?.value : 0;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Icon 
            className="w-4 h-4" 
            style={{ 
              color: iconColor,
              filter: isNeon ? `drop-shadow(0 0 5px ${iconColor})` : 'none'
            }} 
          />
          <span 
            className="font-bold"
            style={{ color: theme.colors.textPrimary }}
          >
            {label}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {hasFeedback && (
            <span 
              className="text-[10px] font-bold px-1"
              style={{
                background: feedbackValue && feedbackValue > 0 ? theme.colors.success : theme.colors.danger,
                color: isNeon ? '#FFFFFF' : theme.colors.textPrimary
              }}
            >
              {feedbackValue && feedbackValue > 0 ? '+' : ''}{feedbackValue}
            </span>
          )}
          <span 
            className="font-bold"
            style={{ 
              color: isLow ? theme.colors.danger : isHigh ? theme.colors.success : theme.colors.textPrimary
            }}
          >
            {value}
          </span>
        </div>
      </div>
      
      {/* Pixel Progress Bar */}
      <div 
        className="relative h-5 overflow-hidden"
        style={{ 
          background: theme.colors.bgSecondary,
          border: `3px solid ${theme.colors.cardBorder}`,
          boxShadow: `inset 2px 2px 0 ${theme.colors.cardShadow}`
        }}
      >
        {/* Fill */}
        <div
          className="h-full transition-all duration-200"
          style={{ 
            width: `${value}%`,
            background: iconColor,
            boxShadow: isNeon ? `0 0 10px ${iconColor}` : 'none'
          }}
        />
        
        {/* Pixel segments overlay */}
        <div className="absolute inset-0 flex pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <div 
              key={i} 
              className="flex-1 border-r"
              style={{ 
                borderColor: `${theme.colors.cardBorder}40`,
                height: '100%'
              }}
            />
          ))}
        </div>
        
        {/* Low indicator blink */}
        {isLow && (
          <div 
            className="absolute inset-0 animate-pulse"
            style={{ background: `${theme.colors.danger}30` }}
          />
        )}
      </div>
    </div>
  );
}
