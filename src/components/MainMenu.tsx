import { Play, HelpCircle, Crown, Wallet, Heart, Leaf, Scale, Shield, Gamepad2 } from 'lucide-react';
import { ThemeSelector } from './ThemeSelector';
import type { Theme, ThemeType } from '@/types/theme';

interface MainMenuProps {
  onStart: () => void;
  theme: Theme;
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

export function MainMenu({ onStart, theme, currentTheme, onThemeChange }: MainMenuProps) {
  const isNeon = currentTheme === 'neon';

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: theme.colors.bgGradient }}
    >
      {/* Decorative pixel elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating pixel squares */}
        <div 
          className="absolute top-10 left-10 w-8 h-8 animate-float"
          style={{ 
            background: theme.colors.statEconomy,
            boxShadow: isNeon ? `0 0 20px ${theme.colors.statEconomy}` : 'none'
          }}
        />
        <div 
          className="absolute top-32 right-20 w-6 h-6 animate-float"
          style={{ 
            background: theme.colors.statQuality,
            animationDelay: '0.5s',
            boxShadow: isNeon ? `0 0 20px ${theme.colors.statQuality}` : 'none'
          }}
        />
        <div 
          className="absolute bottom-32 left-20 w-10 h-10 animate-float"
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
        
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, ${theme.colors.cardBorder} 1px, transparent 1px),
              linear-gradient(to bottom, ${theme.colors.cardBorder} 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }}
        />
      </div>

      <div className="relative w-full max-w-lg">
        {/* Main Card */}
        <div 
          className="pixel-card p-6"
          style={{
            background: theme.colors.cardBg,
            borderColor: theme.colors.cardBorder,
            boxShadow: `8px 8px 0 ${theme.colors.cardShadow}`
          }}
        >
          {/* Header */}
          <div className="text-center mb-6">
            <div className="flex justify-center mb-4">
              <div 
                className="w-20 h-20 flex items-center justify-center"
                style={{
                  background: theme.colors.accentPrimary,
                  border: `4px solid ${theme.colors.textPrimary}`,
                  boxShadow: isNeon ? `0 0 30px ${theme.colors.accentPrimary}` : `4px 4px 0 ${theme.colors.cardShadow}`
                }}
              >
                <Crown 
                  className="w-10 h-10" 
                  style={{ color: isNeon ? '#FFFFFF' : theme.colors.textPrimary }} 
                />
              </div>
            </div>
            <h1 
              className="text-2xl mb-2"
              style={{ 
                color: theme.colors.textPrimary,
                textShadow: isNeon ? `0 0 10px ${theme.colors.accentPrimary}` : 'none'
              }}
            >
              นายกฯ Simulator
            </h1>
            <p 
              className="text-sm font-medium"
              style={{ color: theme.colors.textMuted }}
            >
              บริหารประเทศให้รอด 20 เดือน!
            </p>
          </div>
          
          {/* Theme Selector */}
          <div className="mb-6">
            <ThemeSelector 
              currentTheme={currentTheme}
              theme={theme}
              onThemeChange={onThemeChange}
            />
          </div>
          
          {/* How to Play */}
          <div 
            className="pixel-border p-4 mb-6"
            style={{
              background: isNeon ? 'rgba(0,0,0,0.3)' : theme.colors.bgSecondary,
              borderColor: theme.colors.cardBorder
            }}
          >
            <h3 
              className="text-sm mb-4 flex items-center gap-2"
              style={{ color: theme.colors.textPrimary }}
            >
              <HelpCircle className="w-4 h-4" style={{ color: theme.colors.accentPrimary }} />
              วิธีเล่น
            </h3>
            <ul className="text-xs space-y-3" style={{ color: theme.colors.textSecondary }}>
              <li className="flex items-start gap-3">
                <span 
                  className="flex-shrink-0 w-5 h-5 flex items-center justify-center font-bold text-xs"
                  style={{ 
                    background: theme.colors.accentPrimary,
                    color: isNeon ? '#FFFFFF' : theme.colors.textPrimary
                  }}
                >
                  1
                </span>
                <span>คุณคือนายกรัฐมนตรีที่ต้องบริหารประเทศ</span>
              </li>
              <li className="flex items-start gap-3">
                <span 
                  className="flex-shrink-0 w-5 h-5 flex items-center justify-center font-bold text-xs"
                  style={{ 
                    background: theme.colors.accentPrimary,
                    color: isNeon ? '#FFFFFF' : theme.colors.textPrimary
                  }}
                >
                  2
                </span>
                <span>รักษาค่าพลัง 5 ด้านให้อยู่ในระดับดี (0-100)</span>
              </li>
              <li className="flex items-start gap-3">
                <span 
                  className="flex-shrink-0 w-5 h-5 flex items-center justify-center font-bold text-xs"
                  style={{ 
                    background: theme.colors.accentPrimary,
                    color: isNeon ? '#FFFFFF' : theme.colors.textPrimary
                  }}
                >
                  3
                </span>
                <span>เลือกตอบเหตุการณ์ต่างๆ อย่างระมัดระวัง</span>
              </li>
              <li className="flex items-start gap-3">
                <span 
                  className="flex-shrink-0 w-5 h-5 flex items-center justify-center font-bold text-xs"
                  style={{ 
                    background: theme.colors.accentPrimary,
                    color: isNeon ? '#FFFFFF' : theme.colors.textPrimary
                  }}
                >
                  4
                </span>
                <span>อย่าให้ค่าใดค่าหนึ่งเป็น 0 หรือความเหลื่อมล้ำถึง 100!</span>
              </li>
            </ul>
          </div>

          {/* Stats Preview */}
          <div className="grid grid-cols-5 gap-2 mb-6">
            {[
              { icon: Wallet, color: theme.colors.statEconomy, label: 'เศรษฐกิจ' },
              { icon: Heart, color: theme.colors.statQuality, label: 'สุขภาพ' },
              { icon: Leaf, color: theme.colors.statEnvironment, label: 'สิ่งแวดล้อม' },
              { icon: Scale, color: theme.colors.statInequality, label: 'เท่าเทียม' },
              { icon: Shield, color: theme.colors.statStability, label: 'มั่นคง' }
            ].map((stat, i) => (
              <div 
                key={i}
                className="pixel-border p-2 text-center"
                style={{
                  background: theme.colors.cardBg,
                  borderColor: stat.color
                }}
              >
                <div className="flex justify-center mb-1">
                  <stat.icon 
                    className="w-5 h-5" 
                    style={{ 
                      color: stat.color,
                      filter: isNeon ? `drop-shadow(0 0 5px ${stat.color})` : 'none'
                    }} 
                  />
                </div>
                <div 
                  className="text-[8px] font-medium"
                  style={{ color: theme.colors.textMuted }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Start Button */}
          <button 
            onClick={onStart}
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
              <Play className="w-4 h-4" />
              เริ่มเป็นนายก!
            </span>
          </button>
        </div>

        {/* Footer decoration */}
        <div 
          className="text-center mt-4 text-xs flex items-center justify-center gap-2"
          style={{ color: theme.colors.textMuted }}
        >
          <Gamepad2 className="w-4 h-4" />
          เกมจำลองการบริหารประเทศ
          <Gamepad2 className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
