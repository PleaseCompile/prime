import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import type { Theme, ThemeType } from '@/types/theme';
import { ThemeSelector } from '../ThemeSelector';

interface AdminLoginProps {
  theme: Theme;
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

export function AdminLogin({ theme, currentTheme, onThemeChange }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAdminAuth();
  const navigate = useNavigate();
  const isNeon = currentTheme === 'neon';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (login(password)) {
      navigate('/admin/dashboard');
    } else {
      setError('รหัสผ่านไม่ถูกต้อง');
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: theme.colors.bgGradient }}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute top-10 left-10 w-8 h-8 animate-float"
          style={{ 
            background: theme.colors.danger,
            boxShadow: isNeon ? `0 0 20px ${theme.colors.danger}` : 'none'
          }}
        />
        <div 
          className="absolute bottom-20 right-20 w-6 h-6 animate-float"
          style={{ 
            background: theme.colors.accentPrimary,
            animationDelay: '0.5s',
            boxShadow: isNeon ? `0 0 20px ${theme.colors.accentPrimary}` : 'none'
          }}
        />
      </div>

      <div className="w-full max-w-md relative">
        {/* Back button */}
        <button
          onClick={() => navigate('/')}
          className="mb-4 flex items-center gap-2 px-4 py-2 text-sm font-bold transition-all"
          style={{
            background: theme.colors.cardBg,
            color: theme.colors.textSecondary,
            border: `3px solid ${theme.colors.cardBorder}`,
            boxShadow: `3px 3px 0 ${theme.colors.cardShadow}`
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translate(-2px, -2px)';
            e.currentTarget.style.boxShadow = `5px 5px 0 ${theme.colors.cardShadow}`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translate(0, 0)';
            e.currentTarget.style.boxShadow = `3px 3px 0 ${theme.colors.cardShadow}`;
          }}
        >
          <ArrowLeft className="w-4 h-4" />
          กลับหน้าแรก
        </button>

        {/* Theme Selector */}
        <div className="mb-4">
          <ThemeSelector 
            currentTheme={currentTheme}
            theme={theme}
            onThemeChange={onThemeChange}
          />
        </div>

        {/* Login Card */}
        <div 
          className="pixel-card p-8"
          style={{
            background: theme.colors.cardBg,
            borderColor: theme.colors.cardBorder,
            boxShadow: `8px 8px 0 ${theme.colors.cardShadow}`
          }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div 
                className="w-20 h-20 flex items-center justify-center"
                style={{
                  background: theme.colors.danger,
                  border: `4px solid ${theme.colors.textPrimary}`,
                  boxShadow: isNeon ? `0 0 30px ${theme.colors.danger}` : `4px 4px 0 ${theme.colors.cardShadow}`
                }}
              >
                <Lock 
                  className="w-10 h-10" 
                  style={{ color: '#FFFFFF' }} 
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
              Admin Panel
            </h1>
            <p 
              className="text-sm"
              style={{ color: theme.colors.textMuted }}
            >
              เข้าสู่ระบบจัดการเหตุการณ์
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label 
                className="block text-sm font-bold mb-2"
                style={{ color: theme.colors.textPrimary }}
              >
                รหัสผ่าน
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="กรอกรหัสผ่าน..."
                  className="w-full px-4 py-3 text-sm outline-none transition-all"
                  style={{
                    background: theme.colors.bgSecondary,
                    color: theme.colors.textPrimary,
                    border: `3px solid ${theme.colors.cardBorder}`,
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: theme.colors.textMuted }}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div 
                className="p-3 text-sm font-bold text-center"
                style={{
                  background: `${theme.colors.danger}30`,
                  color: theme.colors.danger,
                  border: `2px solid ${theme.colors.danger}`
                }}
              >
                {error}
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              className="w-full py-4 text-sm font-bold transition-all"
              style={{
                background: theme.colors.danger,
                color: '#FFFFFF',
                border: `4px solid ${theme.colors.textPrimary}`,
                boxShadow: isNeon 
                  ? `0 0 20px ${theme.colors.danger}, 4px 4px 0 ${theme.colors.cardShadow}`
                  : `4px 4px 0 ${theme.colors.cardShadow}`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translate(-2px, -2px)';
                e.currentTarget.style.boxShadow = isNeon 
                  ? `0 0 30px ${theme.colors.danger}, 6px 6px 0 ${theme.colors.cardShadow}`
                  : `6px 6px 0 ${theme.colors.cardShadow}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translate(0, 0)';
                e.currentTarget.style.boxShadow = isNeon 
                  ? `0 0 20px ${theme.colors.danger}, 4px 4px 0 ${theme.colors.cardShadow}`
                  : `4px 4px 0 ${theme.colors.cardShadow}`;
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = 'translate(4px, 4px)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = 'translate(-2px, -2px)';
                e.currentTarget.style.boxShadow = isNeon 
                  ? `0 0 30px ${theme.colors.danger}, 6px 6px 0 ${theme.colors.cardShadow}`
                  : `6px 6px 0 ${theme.colors.cardShadow}`;
              }}
            >
              เข้าสู่ระบบ
            </button>
          </form>

          {/* Hint */}
          <div 
            className="mt-6 text-center text-xs"
            style={{ color: theme.colors.textMuted }}
          >
            รหัสผ่านสำหรับทดสอบ: admin123
          </div>
        </div>
      </div>
    </div>
  );
}
