import type { GameOverReason, GameState } from '@/types/game';
import { RotateCcw, Trophy, Skull, Wallet, Heart, Leaf, Scale, Shield, Calendar } from 'lucide-react';
import type { Theme, ThemeType } from '@/types/theme';
import { ThemeSelector } from './ThemeSelector';

interface GameOverScreenProps {
  reason: GameOverReason;
  gameState: GameState;
  onRestart: () => void;
  theme: Theme;
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

export function GameOverScreen({ reason, gameState, onRestart, theme, currentTheme, onThemeChange }: GameOverScreenProps) {
  const isGoodEnding = reason.type === 'good';
  const isNeon = currentTheme === 'neon';

  const getFinalStats = () => {
    const stats = [
      { label: 'เศรษฐกิจ', value: gameState.economy, icon: Wallet, color: theme.colors.statEconomy },
      { label: 'คุณภาพชีวิต', value: gameState.qualityOfLife, icon: Heart, color: theme.colors.statQuality },
      { label: 'สิ่งแวดล้อม', value: gameState.environment, icon: Leaf, color: theme.colors.statEnvironment },
      { label: 'ความเหลื่อมล้ำ', value: gameState.inequality, icon: Scale, color: theme.colors.statInequality },
      { label: 'เสถียรภาพ', value: gameState.stability, icon: Shield, color: theme.colors.statStability }
    ];

    const total = stats.reduce((sum, s) => sum + (s.label === 'ความเหลื่อมล้ำ' ? 100 - s.value : s.value), 0);
    const average = Math.round(total / 5);

    return { stats, average };
  };

  const { stats, average } = getFinalStats();

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: theme.colors.bgGradient }}
    >
      {/* Decorative pixel elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-10 left-10 w-8 h-8 animate-float"
          style={{ 
            background: isGoodEnding ? theme.colors.success : theme.colors.danger,
            boxShadow: isNeon ? `0 0 20px ${isGoodEnding ? theme.colors.success : theme.colors.danger}` : 'none'
          }}
        />
        <div 
          className="absolute top-20 right-20 w-6 h-6 animate-float"
          style={{ 
            background: theme.colors.accentPrimary,
            animationDelay: '0.5s',
            boxShadow: isNeon ? `0 0 20px ${theme.colors.accentPrimary}` : 'none'
          }}
        />
        <div 
          className="absolute bottom-20 left-20 w-10 h-10 animate-float"
          style={{ 
            background: theme.colors.statEnvironment,
            animationDelay: '1s',
            boxShadow: isNeon ? `0 0 20px ${theme.colors.statEnvironment}` : 'none'
          }}
        />
        <div 
          className="absolute bottom-10 right-10 w-5 h-5 animate-float"
          style={{ 
            background: theme.colors.statStability,
            animationDelay: '1.5s',
            boxShadow: isNeon ? `0 0 20px ${theme.colors.statStability}` : 'none'
          }}
        />
      </div>

      <div className="w-full max-w-lg relative">
        {/* Theme Selector */}
        <div className="mb-4 flex justify-end">
          <div className="w-48">
            <ThemeSelector 
              currentTheme={currentTheme}
              theme={theme}
              onThemeChange={onThemeChange}
            />
          </div>
        </div>

        <div 
          className="w-full overflow-hidden pixel-card"
          style={{
            background: theme.colors.cardBg,
            borderColor: theme.colors.cardBorder,
            boxShadow: `8px 8px 0 ${theme.colors.cardShadow}`
          }}
        >
          {/* Header */}
          <div 
            className="text-center p-6"
            style={{
              background: isGoodEnding ? theme.colors.success : theme.colors.danger,
              borderBottom: `4px solid ${theme.colors.textPrimary}`
            }}
          >
            <div className="flex justify-center mb-4">
              <div 
                className="w-20 h-20 flex items-center justify-center"
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  border: `4px solid rgba(255,255,255,0.4)`,
                  boxShadow: isNeon ? `0 0 30px rgba(255,255,255,0.5)` : 'none'
                }}
              >
                {isGoodEnding ? (
                  <Trophy className="w-10 h-10 text-white" />
                ) : (
                  <Skull className="w-10 h-10 text-white" />
                )}
              </div>
            </div>
            <h1 
              className="text-xl mb-2"
              style={{ 
                color: '#FFFFFF',
                textShadow: isNeon ? '0 0 10px rgba(255,255,255,0.8)' : '2px 2px 0 rgba(0,0,0,0.3)'
              }}
            >
              {reason.title}
            </h1>
            <p className="text-white/90 text-sm">{reason.message}</p>
          </div>
          
          {/* Content */}
          <div className="p-5 space-y-5">
            {/* Score */}
            <div className="text-center">
              <div 
                className="text-xs mb-1"
                style={{ color: theme.colors.textMuted }}
              >
                คะแนนรวม
              </div>
              <div 
                className="text-4xl"
                style={{ 
                  color: average >= 60 ? theme.colors.success : average >= 40 ? theme.colors.warning : theme.colors.danger,
                  textShadow: isNeon ? `0 0 20px ${average >= 60 ? theme.colors.success : average >= 40 ? theme.colors.warning : theme.colors.danger}` : '2px 2px 0 rgba(0,0,0,0.1)'
                }}
              >
                {average}
                <span className="text-xl" style={{ color: theme.colors.textMuted }}>/100</span>
              </div>
            </div>

            {/* Stats */}
            <div 
              className="pixel-border p-3"
              style={{
                background: theme.colors.bgSecondary,
                borderColor: theme.colors.cardBorder
              }}
            >
              <h3 
                className="text-sm mb-3 text-center"
                style={{ color: theme.colors.textPrimary }}
              >
                สถิติสุดท้าย
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div 
                      key={stat.label} 
                      className="flex items-center justify-between p-2"
                      style={{
                        background: theme.colors.cardBg,
                        border: `3px solid ${stat.color}`
                      }}
                    >
                      <span 
                        className="flex items-center gap-2 text-xs"
                        style={{ color: theme.colors.textSecondary }}
                      >
                        <Icon 
                          className="w-4 h-4" 
                          style={{ 
                            color: stat.color,
                            filter: isNeon ? `drop-shadow(0 0 5px ${stat.color})` : 'none'
                          }} 
                        />
                        <span>{stat.label}</span>
                      </span>
                      <span 
                        className="font-bold"
                        style={{ color: stat.color }}
                      >
                        {stat.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Turn info */}
            <div 
              className="text-center text-xs flex items-center justify-center gap-2"
              style={{ color: theme.colors.textMuted }}
            >
              <Calendar className="w-4 h-4" />
              คุณอยู่ในตำแหน่งนายกฯ ได้
              <span 
                className="font-bold"
                style={{ color: theme.colors.statStability }}
              >
                {gameState.turn - 1}
              </span>
              เดือน
            </div>

            {/* Restart Button */}
            <button 
              onClick={onRestart}
              className="w-full py-4 text-sm font-bold transition-all"
              style={{
                background: theme.colors.buttonPrimary,
                color: isNeon ? '#FFFFFF' : theme.colors.textPrimary,
                border: `4px solid ${theme.colors.textPrimary}`,
                boxShadow: isNeon 
                  ? `0 0 20px ${theme.colors.buttonPrimary}, 4px 4px 0 ${theme.colors.buttonShadow}`
                  : `4px 4px 0 ${theme.colors.buttonShadow}`,
                textShadow: isNeon ? '0 0 5px rgba(255,255,255,0.5)' : 'none'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translate(-2px, -2px)';
                e.currentTarget.style.boxShadow = isNeon 
                  ? `0 0 30px ${theme.colors.buttonPrimary}, 6px 6px 0 ${theme.colors.buttonShadow}`
                  : `6px 6px 0 ${theme.colors.buttonShadow}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translate(0, 0)';
                e.currentTarget.style.boxShadow = isNeon 
                  ? `0 0 20px ${theme.colors.buttonPrimary}, 4px 4px 0 ${theme.colors.buttonShadow}`
                  : `4px 4px 0 ${theme.colors.buttonShadow}`;
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = 'translate(4px, 4px)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = 'translate(-2px, -2px)';
                e.currentTarget.style.boxShadow = isNeon 
                  ? `0 0 30px ${theme.colors.buttonPrimary}, 6px 6px 0 ${theme.colors.buttonShadow}`
                  : `6px 6px 0 ${theme.colors.buttonShadow}`;
              }}
            >
              <span className="flex items-center justify-center gap-2">
                <RotateCcw className="w-4 h-4" />
                เล่นใหม่
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
