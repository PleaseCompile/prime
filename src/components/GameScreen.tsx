import { StatusPanel } from './StatusPanel';
import { EventCard } from './EventCard';
import { ChoiceButtons } from './ChoiceButtons';
import type { GameState, GameEvent } from '@/types/game';
import { Calendar, Palette } from 'lucide-react';
import type { Theme, ThemeType } from '@/types/theme';
import { ThemeSelector } from './ThemeSelector';

interface GameScreenProps {
  gameState: GameState;
  currentEvent: GameEvent | null;
  dateDisplay: string;
  feedback: { stat: string; value: number } | null;
  isLoading: boolean;
  onSelectChoice: (index: number) => void;
  theme: Theme;
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

export function GameScreen({ 
  gameState, 
  currentEvent, 
  dateDisplay, 
  feedback, 
  isLoading, 
  onSelectChoice,
  theme,
  currentTheme,
  onThemeChange
}: GameScreenProps) {
  const isNeon = currentTheme === 'neon';

  return (
    <div 
      className="min-h-screen p-4 md:p-6"
      style={{ background: theme.colors.bgGradient }}
    >
      {/* Decorative pixel elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating pixel squares */}
        <div 
          className="absolute top-16 left-8 w-6 h-6 animate-float"
          style={{ 
            background: theme.colors.statEconomy,
            boxShadow: isNeon ? `0 0 15px ${theme.colors.statEconomy}` : 'none'
          }}
        />
        <div 
          className="absolute top-32 right-12 w-4 h-4 animate-float"
          style={{ 
            background: theme.colors.statQuality,
            animationDelay: '0.7s',
            boxShadow: isNeon ? `0 0 15px ${theme.colors.statQuality}` : 'none'
          }}
        />
        <div 
          className="absolute bottom-40 left-16 w-8 h-8 animate-float"
          style={{ 
            background: theme.colors.statEnvironment,
            animationDelay: '1.2s',
            boxShadow: isNeon ? `0 0 15px ${theme.colors.statEnvironment}` : 'none'
          }}
        />
        <div 
          className="absolute bottom-20 right-8 w-5 h-5 animate-float"
          style={{ 
            background: theme.colors.statStability,
            animationDelay: '1.8s',
            boxShadow: isNeon ? `0 0 15px ${theme.colors.statStability}` : 'none'
          }}
        />
        
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(to right, ${theme.colors.cardBorder} 1px, transparent 1px),
              linear-gradient(to bottom, ${theme.colors.cardBorder} 1px, transparent 1px)
            `,
            backgroundSize: '24px 24px'
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto space-y-4 relative">
        {/* Header with Theme Selector */}
        <div className="flex items-center justify-between">
          <div 
            className="pixel-card px-4 py-2 flex items-center gap-2"
            style={{
              background: theme.colors.cardBg,
              borderColor: theme.colors.cardBorder,
              boxShadow: `3px 3px 0 ${theme.colors.cardShadow}`
            }}
          >
            <Palette 
              className="w-4 h-4" 
              style={{ color: theme.colors.accentPrimary }} 
            />
            <span className="text-xs font-bold" style={{ color: theme.colors.textSecondary }}>
              ธีม: {theme.nameTh}
            </span>
          </div>
          
          <div className="w-48">
            <ThemeSelector 
              currentTheme={currentTheme}
              theme={theme}
              onThemeChange={onThemeChange}
            />
          </div>
        </div>

        {/* Zone A: Status Panel */}
        <StatusPanel 
          gameState={gameState} 
          dateDisplay={dateDisplay}
          feedback={feedback}
          theme={theme}
          isNeon={isNeon}
        />

        {/* Loading overlay */}
        {isLoading && (
          <div 
            className="fixed inset-0 flex items-center justify-center z-50"
            style={{ background: `${theme.colors.bgPrimary}CC` }}
          >
            <div 
              className="pixel-card p-6 flex items-center gap-3"
              style={{
                background: theme.colors.cardBg,
                borderColor: theme.colors.cardBorder,
                boxShadow: `6px 6px 0 ${theme.colors.cardShadow}`
              }}
            >
              <div 
                className="w-6 h-6 border-4 animate-spin"
                style={{ 
                  borderColor: theme.colors.accentPrimary,
                  borderTopColor: 'transparent'
                }}
              />
              <span 
                className="font-medium text-sm"
                style={{ color: theme.colors.textPrimary }}
              >
                กำลังประมวลผล...
              </span>
            </div>
          </div>
        )}

        {/* Zone B & C: Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left: Event Card */}
          <div className="flex flex-col">
            <EventCard 
              event={currentEvent} 
              theme={theme}
              isNeon={isNeon}
            />
          </div>

          {/* Right: Choice Buttons */}
          <div className="flex flex-col">
            {currentEvent && (
              <ChoiceButtons 
                choices={currentEvent.choices}
                onSelect={onSelectChoice}
                disabled={isLoading}
                theme={theme}
                isNeon={isNeon}
              />
            )}
          </div>
        </div>

        {/* Turn indicator */}
        <div className="text-center pt-2">
          <span 
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold"
            style={{
              background: theme.colors.cardBg,
              color: theme.colors.textMuted,
              border: `3px solid ${theme.colors.cardBorder}`,
              boxShadow: `3px 3px 0 ${theme.colors.cardShadow}`
            }}
          >
            <Calendar className="w-4 h-4" />
            เหตุการณ์ที่ {gameState.turn} / {gameState.maxTurns}
          </span>
        </div>
      </div>
    </div>
  );
}
