import type { Choice } from '@/types/game';
import { TrendingUp, TrendingDown, Minus, Target } from 'lucide-react';
import type { Theme } from '@/types/theme';

interface ChoiceButtonsProps {
  choices: Choice[];
  onSelect: (index: number) => void;
  disabled: boolean;
  theme: Theme;
  isNeon: boolean;
}

function getEffectSummary(effects: Choice['effects'], theme: Theme): { icon: React.ReactNode; text: string; bgColor: string; textColor: string; borderColor: string }[] {
  const summaries: { icon: React.ReactNode; text: string; bgColor: string; textColor: string; borderColor: string }[] = [];
  
  const statLabels: Record<string, string> = {
    economy: 'ศก.',
    qualityOfLife: 'สุข',
    environment: 'โลก',
    inequality: 'เหลื่อม',
    stability: 'มั่น'
  };

  Object.entries(effects).forEach(([key, value]) => {
    if (value !== 0) {
      const isPositive = value > 0;
      const bgColor = isPositive ? `${theme.colors.success}30` : `${theme.colors.danger}30`;
      const textColor = isPositive ? theme.colors.success : theme.colors.danger;
      const borderColor = isPositive ? theme.colors.success : theme.colors.danger;
      const icon = isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />;
      
      summaries.push({
        icon,
        text: `${statLabels[key]} ${value > 0 ? '+' : ''}${value}`,
        bgColor,
        textColor,
        borderColor
      });
    }
  });

  if (summaries.length === 0) {
    summaries.push({
      icon: <Minus className="w-3 h-3" />,
      text: 'ไม่มีผล',
      bgColor: `${theme.colors.textMuted}20`,
      textColor: theme.colors.textMuted,
      borderColor: theme.colors.textMuted
    });
  }

  return summaries;
}

export function ChoiceButtons({ choices, onSelect, disabled, theme, isNeon }: ChoiceButtonsProps) {
  const labels = ['A', 'B', 'C'];
  const buttonColors = [
    { bg: theme.colors.statStability, shadow: isNeon ? theme.colors.statStability : `${theme.colors.statStability}80` },
    { bg: theme.colors.statEnvironment, shadow: isNeon ? theme.colors.statEnvironment : `${theme.colors.statEnvironment}80` },
    { bg: theme.colors.accentPrimary, shadow: isNeon ? theme.colors.accentPrimary : `${theme.colors.accentPrimary}80` }
  ];

  return (
    <div className="w-full space-y-3">
      <h3 
        className="text-sm mb-3 flex items-center gap-2"
        style={{ color: theme.colors.textPrimary }}
      >
        <Target 
          className="w-4 h-4" 
          style={{ 
            color: theme.colors.accentPrimary,
            filter: isNeon ? `drop-shadow(0 0 5px ${theme.colors.accentPrimary})` : 'none'
          }} 
        /> 
        การตัดสินใจของคุณ
      </h3>
      
      {choices.map((choice, index) => {
        const effectSummaries = getEffectSummary(choice.effects, theme);
        const colors = buttonColors[index];
        
        return (
          <button
            key={choice.id}
            onClick={() => onSelect(index)}
            disabled={disabled}
            className="w-full p-4 text-left transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: theme.colors.cardBg,
              border: `4px solid ${theme.colors.cardBorder}`,
              boxShadow: `4px 4px 0 ${theme.colors.cardShadow}`
            }}
            onMouseEnter={(e) => {
              if (!disabled) {
                e.currentTarget.style.transform = 'translate(-2px, -2px)';
                e.currentTarget.style.boxShadow = `6px 6px 0 ${theme.colors.cardShadow}`;
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translate(0, 0)';
              e.currentTarget.style.boxShadow = `4px 4px 0 ${theme.colors.cardShadow}`;
            }}
            onMouseDown={(e) => {
              if (!disabled) {
                e.currentTarget.style.transform = 'translate(4px, 4px)';
                e.currentTarget.style.boxShadow = 'none';
              }
            }}
            onMouseUp={(e) => {
              if (!disabled) {
                e.currentTarget.style.transform = 'translate(-2px, -2px)';
                e.currentTarget.style.boxShadow = `6px 6px 0 ${theme.colors.cardShadow}`;
              }
            }}
          >
            <div className="flex items-start gap-3">
              {/* Choice Letter */}
              <div 
                className="flex-shrink-0 w-9 h-9 flex items-center justify-center font-bold text-sm"
                style={{ 
                  background: colors.bg,
                  color: isNeon ? '#FFFFFF' : theme.colors.textPrimary,
                  border: `2px solid ${theme.colors.textPrimary}`,
                  boxShadow: isNeon ? `0 0 10px ${colors.bg}` : `0 3px 0 ${colors.shadow}`
                }}
              >
                {labels[index]}
              </div>
              
              {/* Choice Text */}
              <div className="flex-1">
                <p 
                  className="font-medium leading-relaxed text-sm mb-2"
                  style={{ color: theme.colors.textPrimary }}
                >
                  {choice.text}
                </p>
                
                {/* Effect hints */}
                <div className="flex items-center gap-2 flex-wrap">
                  {effectSummaries.map((effect, i) => (
                    <span 
                      key={i} 
                      className="flex items-center gap-1 text-[10px] px-2 py-0.5 font-bold"
                      style={{ 
                        background: effect.bgColor, 
                        color: effect.textColor,
                        border: `2px solid ${effect.borderColor}`
                      }}
                    >
                      {effect.icon}
                      {effect.text}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
