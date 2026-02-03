import { StatusBar } from './StatusBar';
import type { GameState } from '@/types/game';
import { Wallet, Heart, Leaf, Scale, Shield, BarChart3 } from 'lucide-react';
import type { Theme } from '@/types/theme';

interface StatusPanelProps {
  gameState: GameState;
  dateDisplay: string;
  feedback: { stat: string; value: number } | null;
  theme: Theme;
  isNeon: boolean;
}

const STATS = [
  { key: 'economy', label: 'เศรษฐกิจ', icon: Wallet, iconColor: (t: Theme) => t.colors.statEconomy },
  { key: 'qualityOfLife', label: 'คุณภาพชีวิต', icon: Heart, iconColor: (t: Theme) => t.colors.statQuality },
  { key: 'environment', label: 'สิ่งแวดล้อม', icon: Leaf, iconColor: (t: Theme) => t.colors.statEnvironment },
  { key: 'inequality', label: 'ความเหลื่อมล้ำ', icon: Scale, iconColor: (t: Theme) => t.colors.statInequality },
  { key: 'stability', label: 'ความมั่นคง', icon: Shield, iconColor: (t: Theme) => t.colors.statStability }
] as const;

export function StatusPanel({ gameState, dateDisplay, feedback, theme, isNeon }: StatusPanelProps) {
  return (
    <div 
      className="pixel-card p-4"
      style={{
        background: theme.colors.cardBg,
        borderColor: theme.colors.cardBorder,
        boxShadow: `6px 6px 0 ${theme.colors.cardShadow}`
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 
          className="text-sm flex items-center gap-2"
          style={{ color: theme.colors.textPrimary }}
        >
          <BarChart3 
            className="w-4 h-4" 
            style={{ 
              color: theme.colors.statStability,
              filter: isNeon ? `drop-shadow(0 0 5px ${theme.colors.statStability})` : 'none'
            }} 
          /> 
          สถานะประเทศ
        </h2>
        <span 
          className="text-xs font-bold px-3 py-1"
          style={{
            background: theme.colors.accentPrimary,
            color: isNeon ? '#FFFFFF' : theme.colors.textPrimary,
            border: `2px solid ${theme.colors.textPrimary}`,
            boxShadow: isNeon ? `0 0 10px ${theme.colors.accentPrimary}` : 'none'
          }}
        >
          {dateDisplay}
        </span>
      </div>
      
      <div className="grid grid-cols-5 gap-3">
        {STATS.map((stat) => (
          <StatusBar
            key={stat.key}
            label={stat.label}
            icon={stat.icon}
            iconColor={stat.iconColor(theme)}
            value={gameState[stat.key as keyof GameState] as number}
            feedback={feedback}
            statKey={stat.key}
            theme={theme}
            isNeon={isNeon}
          />
        ))}
      </div>
    </div>
  );
}
