import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { useEvents } from '@/hooks/useEvents';
import { useEventMutations } from '@/hooks/useEventMutations';
import { Plus, Edit2, Trash2, LogOut, Image as ImageIcon, ArrowLeft, Search } from 'lucide-react';
import type { Theme, ThemeType } from '@/types/theme';
import { ThemeSelector } from '../ThemeSelector';

interface AdminDashboardProps {
  theme: Theme;
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

export function AdminDashboard({ theme, currentTheme, onThemeChange }: AdminDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [, setIsDeleting] = useState(false);
  const { logout } = useAdminAuth();
  const navigate = useNavigate();
  const isNeon = currentTheme === 'neon';

  // Use Supabase hooks for data fetching and mutations
  const { events, isLoading } = useEvents();
  const { deleteEvent } = useEventMutations();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleDelete = async (id: number) => {
    if (confirm('คุณแน่ใจหรือไม่ที่จะลบเหตุการณ์นี้?')) {
      setIsDeleting(true);
      const result = await deleteEvent(id);
      if (!result.success) {
        alert('ลบเหตุการณ์ไม่สำเร็จ: ' + result.error);
      }
      setIsDeleting(false);
      // Events will auto-refresh via real-time subscription
    }
  };

  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: theme.colors.bgGradient }}
      >
        <div
          className="pixel-card p-8"
          style={{
            background: theme.colors.cardBg,
            borderColor: theme.colors.cardBorder,
          }}
        >
          <div className="text-center" style={{ color: theme.colors.textMuted }}>
            กำลังโหลด...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen p-4 md:p-6"
      style={{ background: theme.colors.bgGradient }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          className="pixel-card p-4 mb-6 flex flex-wrap items-center justify-between gap-4"
          style={{
            background: theme.colors.cardBg,
            borderColor: theme.colors.cardBorder,
            boxShadow: `6px 6px 0 ${theme.colors.cardShadow}`
          }}
        >
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 px-3 py-2 text-sm font-bold transition-all"
              style={{
                background: theme.colors.bgSecondary,
                color: theme.colors.textSecondary,
                border: `3px solid ${theme.colors.cardBorder}`,
                boxShadow: `2px 2px 0 ${theme.colors.cardShadow}`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translate(-1px, -1px)';
                e.currentTarget.style.boxShadow = `4px 4px 0 ${theme.colors.cardShadow}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translate(0, 0)';
                e.currentTarget.style.boxShadow = `2px 2px 0 ${theme.colors.cardShadow}`;
              }}
            >
              <ArrowLeft className="w-4 h-4" />
              กลับเกม
            </button>
            <h1
              className="text-xl"
              style={{ color: theme.colors.textPrimary }}
            >
              Admin Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-40">
              <ThemeSelector
                currentTheme={currentTheme}
                theme={theme}
                onThemeChange={onThemeChange}
              />
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm font-bold transition-all"
              style={{
                background: theme.colors.danger,
                color: '#FFFFFF',
                border: `3px solid ${theme.colors.textPrimary}`,
                boxShadow: `2px 2px 0 ${theme.colors.cardShadow}`
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translate(-1px, -1px)';
                e.currentTarget.style.boxShadow = `4px 4px 0 ${theme.colors.cardShadow}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translate(0, 0)';
                e.currentTarget.style.boxShadow = `2px 2px 0 ${theme.colors.cardShadow}`;
              }}
            >
              <LogOut className="w-4 h-4" />
              ออกจากระบบ
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div
            className="pixel-card p-4 text-center"
            style={{
              background: theme.colors.cardBg,
              borderColor: theme.colors.statStability,
              boxShadow: `4px 4px 0 ${theme.colors.cardShadow}`
            }}
          >
            <div
              className="text-3xl font-bold"
              style={{ color: theme.colors.statStability }}
            >
              {events.length}
            </div>
            <div
              className="text-xs"
              style={{ color: theme.colors.textMuted }}
            >
              เหตุการณ์ทั้งหมด
            </div>
          </div>
          <div
            className="pixel-card p-4 text-center"
            style={{
              background: theme.colors.cardBg,
              borderColor: theme.colors.statEnvironment,
              boxShadow: `4px 4px 0 ${theme.colors.cardShadow}`
            }}
          >
            <div
              className="text-3xl font-bold"
              style={{ color: theme.colors.statEnvironment }}
            >
              {events.reduce((sum, e) => sum + e.choices.length, 0)}
            </div>
            <div
              className="text-xs"
              style={{ color: theme.colors.textMuted }}
            >
              ตัวเลือกทั้งหมด
            </div>
          </div>
          <div
            className="pixel-card p-4 text-center"
            style={{
              background: theme.colors.cardBg,
              borderColor: theme.colors.accentPrimary,
              boxShadow: `4px 4px 0 ${theme.colors.cardShadow}`
            }}
          >
            <div
              className="text-3xl font-bold"
              style={{ color: theme.colors.accentPrimary }}
            >
              {Math.max(...events.map(e => e.id), 0)}
            </div>
            <div
              className="text-xs"
              style={{ color: theme.colors.textMuted }}
            >
              ID สูงสุด
            </div>
          </div>
        </div>

        {/* Search and Add */}
        <div
          className="pixel-card p-4 mb-6 flex flex-wrap items-center justify-between gap-4"
          style={{
            background: theme.colors.cardBg,
            borderColor: theme.colors.cardBorder,
            boxShadow: `4px 4px 0 ${theme.colors.cardShadow}`
          }}
        >
          <div className="relative flex-1 min-w-[200px]">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5"
              style={{ color: theme.colors.textMuted }}
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ค้นหาเหตุการณ์..."
              className="w-full pl-10 pr-4 py-3 text-sm outline-none"
              style={{
                background: theme.colors.bgSecondary,
                color: theme.colors.textPrimary,
                border: `3px solid ${theme.colors.cardBorder}`,
              }}
            />
          </div>
          <button
            onClick={() => navigate('/admin/event/new')}
            className="flex items-center gap-2 px-6 py-3 text-sm font-bold transition-all"
            style={{
              background: theme.colors.success,
              color: '#FFFFFF',
              border: `3px solid ${theme.colors.textPrimary}`,
              boxShadow: isNeon
                ? `0 0 20px ${theme.colors.success}, 3px 3px 0 ${theme.colors.cardShadow}`
                : `3px 3px 0 ${theme.colors.cardShadow}`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translate(-2px, -2px)';
              e.currentTarget.style.boxShadow = isNeon
                ? `0 0 30px ${theme.colors.success}, 5px 5px 0 ${theme.colors.cardShadow}`
                : `5px 5px 0 ${theme.colors.cardShadow}`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translate(0, 0)';
              e.currentTarget.style.boxShadow = isNeon
                ? `0 0 20px ${theme.colors.success}, 3px 3px 0 ${theme.colors.cardShadow}`
                : `3px 3px 0 ${theme.colors.cardShadow}`;
            }}
          >
            <Plus className="w-4 h-4" />
            เพิ่มเหตุการณ์ใหม่
          </button>
        </div>

        {/* Events List */}
        <div className="space-y-4">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              className="pixel-card p-4"
              style={{
                background: theme.colors.cardBg,
                borderColor: theme.colors.cardBorder,
                boxShadow: `4px 4px 0 ${theme.colors.cardShadow}`
              }}
            >
              <div className="flex items-start gap-4">
                {/* Thumbnail */}
                <div
                  className="flex-shrink-0 w-24 h-16 overflow-hidden"
                  style={{
                    border: `2px solid ${theme.colors.cardBorder}`,
                    background: theme.colors.bgSecondary
                  }}
                >
                  {event.imageUrl ? (
                    <img
                      src={event.imageUrl}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{ color: theme.colors.textMuted }}
                    >
                      <ImageIcon className="w-6 h-6 opacity-50" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="px-2 py-1 text-xs font-bold flex-shrink-0"
                      style={{
                        background: theme.colors.accentPrimary,
                        color: isNeon ? '#FFFFFF' : theme.colors.textPrimary,
                      }}
                    >
                      #{event.id}
                    </span>
                    <h3
                      className="font-bold truncate"
                      style={{ color: theme.colors.textPrimary }}
                    >
                      {event.title}
                    </h3>
                  </div>
                  <p
                    className="text-sm line-clamp-2"
                    style={{ color: theme.colors.textSecondary }}
                  >
                    {event.description}
                  </p>
                  <div
                    className="mt-2 text-xs flex items-center gap-4"
                    style={{ color: theme.colors.textMuted }}
                  >
                    <span>{event.choices.length} ตัวเลือก</span>
                    <span className="flex items-center gap-1">
                      <ImageIcon className="w-3 h-3" />
                      {event.imageUrl ? 'มีรูปภาพ' : 'ไม่มีรูป'}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => navigate(`/admin/event/${event.id}`)}
                    className="p-2 transition-all"
                    style={{
                      background: theme.colors.statStability,
                      border: `2px solid ${theme.colors.textPrimary}`,
                      boxShadow: `2px 2px 0 ${theme.colors.cardShadow}`
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translate(-1px, -1px)';
                      e.currentTarget.style.boxShadow = `4px 4px 0 ${theme.colors.cardShadow}`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translate(0, 0)';
                      e.currentTarget.style.boxShadow = `2px 2px 0 ${theme.colors.cardShadow}`;
                    }}
                    title="แก้ไข"
                  >
                    <Edit2 className="w-4 h-4 text-white" />
                  </button>
                  <button
                    onClick={() => handleDelete(event.id)}
                    className="p-2 transition-all"
                    style={{
                      background: theme.colors.danger,
                      border: `2px solid ${theme.colors.textPrimary}`,
                      boxShadow: `2px 2px 0 ${theme.colors.cardShadow}`
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translate(-1px, -1px)';
                      e.currentTarget.style.boxShadow = `4px 4px 0 ${theme.colors.cardShadow}`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translate(0, 0)';
                      e.currentTarget.style.boxShadow = `2px 2px 0 ${theme.colors.cardShadow}`;
                    }}
                    title="ลบ"
                  >
                    <Trash2 className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <div
            className="pixel-card p-8 text-center"
            style={{
              background: theme.colors.cardBg,
              borderColor: theme.colors.cardBorder,
              boxShadow: `4px 4px 0 ${theme.colors.cardShadow}`
            }}
          >
            <p style={{ color: theme.colors.textMuted }}>
              {searchTerm ? 'ไม่พบเหตุการณ์ที่ค้นหา' : 'ยังไม่มีเหตุการณ์'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
