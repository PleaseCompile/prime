import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Upload, Loader2, Trash2 } from 'lucide-react';
import { useEventMutations } from '@/hooks/useEventMutations';
import { useImageUpload } from '@/hooks/useImageUpload';
import type { GameEvent, Choice } from '@/types/game';
import type { Theme, ThemeType } from '@/types/theme';
import { ThemeSelector } from '../ThemeSelector';

interface EventEditorProps {
  theme: Theme;
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

const EMPTY_CHOICE: Choice = {
  id: 'A',
  text: '',
  effects: {
    economy: 0,
    qualityOfLife: 0,
    environment: 0,
    inequality: 0,
    stability: 0
  }
};

// Placeholder image when no image is available
const PLACEHOLDER_IMAGE = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="300" viewBox="0 0 600 300"%3E%3Crect fill="%23374151" width="600" height="300"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%239ca3af" font-family="sans-serif" font-size="20"%3ENo Image%3C/text%3E%3C/svg%3E';

export function EventEditor({ theme, currentTheme, onThemeChange }: EventEditorProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isNew = id === 'new';
  const isNeon = currentTheme === 'neon';
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Supabase hooks
  const { createEvent, updateEvent, getEvent } = useEventMutations();
  const { uploadImage, deleteImage, isUploading, uploadError } = useImageUpload();
  const [event, setEvent] = useState<GameEvent>({
    id: 0,
    title: '',
    description: '',
    imageUrl: undefined,
    choices: [{ ...EMPTY_CHOICE }, { ...EMPTY_CHOICE, id: 'B' }, { ...EMPTY_CHOICE, id: 'C' }]
  });
  const [isLoading, setIsLoading] = useState(!isNew);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  // Load event data from Supabase
  useEffect(() => {
    if (!isNew && id) {
      loadEventFromSupabase(parseInt(id));
    } else {
      setIsLoading(false);
    }
  }, [id, isNew]);

  const loadEventFromSupabase = async (eventId: number) => {
    try {
      const loadedEvent = await getEvent(eventId);
      if (loadedEvent) {
        setEvent(loadedEvent);
      }
    } catch (error) {
      console.error('Failed to load event:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setSaveStatus('saving');

    try {
      if (isNew) {
        const result = await createEvent({
          title: event.title,
          description: event.description,
          imageUrl: event.imageUrl,
          choices: event.choices,
        });
        if (result.success && result.id) {
          setSaveStatus('saved');
          setTimeout(() => navigate('/admin/dashboard'), 1000);
        } else {
          setSaveStatus('error');
          alert('บันทึกไม่สำเร็จ: ' + result.error);
        }
      } else {
        const result = await updateEvent(event.id, {
          title: event.title,
          description: event.description,
          imageUrl: event.imageUrl,
          choices: event.choices,
        });
        if (result.success) {
          setSaveStatus('saved');
          setTimeout(() => setSaveStatus('idle'), 2000);
        } else {
          setSaveStatus('error');
          alert('บันทึกไม่สำเร็จ: ' + result.error);
        }
      }
    } catch (error) {
      setSaveStatus('error');
      console.error('Save error:', error);
    }
  };

  // Handle image upload to Supabase Storage
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Upload to Supabase Storage
    const uploadedUrl = await uploadImage(file, event.id || undefined);

    if (uploadedUrl) {
      // Update event state with new image URL
      setEvent(prev => ({ ...prev, imageUrl: uploadedUrl }));

      // Auto-save the image URL to database if editing existing event
      if (!isNew && event.id) {
        const result = await updateEvent(event.id, {
          title: event.title,
          description: event.description,
          imageUrl: uploadedUrl,
          choices: event.choices,
        });
        if (result.success) {
          setSaveStatus('saved');
          setTimeout(() => setSaveStatus('idle'), 2000);
        }
      }
    } else if (uploadError) {
      alert('อัปโหลดรูปไม่สำเร็จ: ' + uploadError);
    }
  };

  // Handle image deletion
  const handleImageDelete = async () => {
    if (!event.imageUrl) return;

    if (confirm('คุณแน่ใจหรือไม่ที่จะลบรูปภาพนี้?')) {
      // Delete from Supabase Storage (only if it's a Supabase URL)
      if (event.imageUrl.includes('supabase')) {
        await deleteImage(event.imageUrl);
      }

      // Update event state
      setEvent(prev => ({ ...prev, imageUrl: undefined }));

      // Auto-save to database
      if (!isNew && event.id) {
        await updateEvent(event.id, {
          title: event.title,
          description: event.description,
          imageUrl: undefined,
          choices: event.choices,
        });
      }
    }
  };

  const updateChoice = (index: number, field: keyof Choice, value: string | number) => {
    setEvent(prev => ({
      ...prev,
      choices: prev.choices.map((c, i) =>
        i === index ? { ...c, [field]: value } : c
      )
    }));
  };

  const updateEffect = (choiceIndex: number, effectKey: keyof Choice['effects'], value: number) => {
    setEvent(prev => ({
      ...prev,
      choices: prev.choices.map((c, i) =>
        i === choiceIndex
          ? { ...c, effects: { ...c.effects, [effectKey]: value } }
          : c
      )
    }));
  };

  if (isLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: theme.colors.bgGradient }}
      >
        <div style={{ color: theme.colors.textMuted }}>กำลังโหลด...</div>
      </div>
    );
  }

  const currentImageUrl = event.imageUrl || PLACEHOLDER_IMAGE;

  return (
    <div
      className="min-h-screen p-4 md:p-6"
      style={{ background: theme.colors.bgGradient }}
    >
      <div className="max-w-4xl mx-auto">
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
              onClick={() => navigate('/admin/dashboard')}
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
              กลับ
            </button>
            <h1
              className="text-xl"
              style={{ color: theme.colors.textPrimary }}
            >
              {isNew ? 'เพิ่มเหตุการณ์ใหม่' : `แก้ไขเหตุการณ์ #${event.id}`}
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
              onClick={handleSave}
              disabled={saveStatus === 'saving' || isUploading}
              className="flex items-center gap-2 px-6 py-2 text-sm font-bold transition-all disabled:opacity-50"
              style={{
                background: saveStatus === 'saved' ? theme.colors.success : theme.colors.accentPrimary,
                color: '#FFFFFF',
                border: `3px solid ${theme.colors.textPrimary}`,
                boxShadow: `2px 2px 0 ${theme.colors.cardShadow}`
              }}
              onMouseEnter={(e) => {
                if (saveStatus !== 'saving') {
                  e.currentTarget.style.transform = 'translate(-1px, -1px)';
                  e.currentTarget.style.boxShadow = `4px 4px 0 ${theme.colors.cardShadow}`;
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translate(0, 0)';
                e.currentTarget.style.boxShadow = `2px 2px 0 ${theme.colors.cardShadow}`;
              }}
            >
              <Save className="w-4 h-4" />
              {saveStatus === 'saving' ? 'กำลังบันทึก...' : saveStatus === 'saved' ? 'บันทึกแล้ว!' : 'บันทึก'}
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {/* Basic Info */}
          <div
            className="pixel-card p-6"
            style={{
              background: theme.colors.cardBg,
              borderColor: theme.colors.cardBorder,
              boxShadow: `4px 4px 0 ${theme.colors.cardShadow}`
            }}
          >
            <h2
              className="text-lg mb-4"
              style={{ color: theme.colors.textPrimary }}
            >
              ข้อมูลพื้นฐาน
            </h2>

            <div className="space-y-4">
              <div>
                <label
                  className="block text-sm font-bold mb-2"
                  style={{ color: theme.colors.textPrimary }}
                >
                  หัวข้อ
                </label>
                <input
                  type="text"
                  value={event.title}
                  onChange={(e) => setEvent(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="ชื่อเหตุการณ์..."
                  className="w-full px-4 py-3 text-sm outline-none"
                  style={{
                    background: theme.colors.bgSecondary,
                    color: theme.colors.textPrimary,
                    border: `3px solid ${theme.colors.cardBorder}`,
                  }}
                />
              </div>

              <div>
                <label
                  className="block text-sm font-bold mb-2"
                  style={{ color: theme.colors.textPrimary }}
                >
                  รายละเอียด
                </label>
                <textarea
                  value={event.description}
                  onChange={(e) => setEvent(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="อธิบายสถานการณ์..."
                  rows={4}
                  className="w-full px-4 py-3 text-sm outline-none resize-none"
                  style={{
                    background: theme.colors.bgSecondary,
                    color: theme.colors.textPrimary,
                    border: `3px solid ${theme.colors.cardBorder}`,
                  }}
                />
              </div>

              {/* Image Upload */}
              <div>
                <label
                  className="block text-sm font-bold mb-2"
                  style={{ color: theme.colors.textPrimary }}
                >
                  รูปภาพ
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />

                {/* Image Preview */}
                <div
                  className="mb-4 relative overflow-hidden"
                  style={{
                    border: `3px solid ${theme.colors.cardBorder}`,
                    background: theme.colors.bgSecondary
                  }}
                >
                  <img
                    src={currentImageUrl}
                    alt="Preview"
                    className="w-full h-auto max-h-64 object-contain"
                    style={{ minHeight: '120px' }}
                  />
                  {isUploading && (
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ background: 'rgba(0,0,0,0.7)' }}
                    >
                      <div className="flex items-center gap-2 text-white">
                        <Loader2 className="w-6 h-6 animate-spin" />
                        <span>กำลังอัปโหลด...</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Upload/Delete Buttons */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-bold transition-all disabled:opacity-50"
                    style={{
                      background: theme.colors.statStability,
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
                    <Upload className="w-4 h-4" />
                    {isUploading ? 'กำลังอัปโหลด...' : event.imageUrl ? 'เปลี่ยนรูป' : 'อัปโหลดรูป'}
                  </button>

                  {event.imageUrl && (
                    <button
                      onClick={handleImageDelete}
                      disabled={isUploading}
                      className="flex items-center gap-2 px-4 py-2 text-sm font-bold transition-all disabled:opacity-50"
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
                      <Trash2 className="w-4 h-4" />
                      ลบรูป
                    </button>
                  )}
                </div>

                {/* Current Image URL Display */}
                {event.imageUrl && (
                  <div
                    className="mt-2 text-xs truncate"
                    style={{ color: theme.colors.textMuted }}
                  >
                    URL: {event.imageUrl}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Choices */}
          <div
            className="pixel-card p-6"
            style={{
              background: theme.colors.cardBg,
              borderColor: theme.colors.cardBorder,
              boxShadow: `4px 4px 0 ${theme.colors.cardShadow}`
            }}
          >
            <h2
              className="text-lg mb-4"
              style={{ color: theme.colors.textPrimary }}
            >
              ตัวเลือก
            </h2>

            <div className="space-y-6">
              {event.choices.map((choice, index) => (
                <div
                  key={choice.id}
                  className="p-4"
                  style={{
                    background: theme.colors.bgSecondary,
                    border: `3px solid ${theme.colors.cardBorder}`
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="px-3 py-1 text-sm font-bold"
                      style={{
                        background: theme.colors.accentPrimary,
                        color: isNeon ? '#FFFFFF' : theme.colors.textPrimary,
                      }}
                    >
                      ตัวเลือก {choice.id}
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label
                        className="block text-xs font-bold mb-1"
                        style={{ color: theme.colors.textSecondary }}
                      >
                        ข้อความ
                      </label>
                      <input
                        type="text"
                        value={choice.text}
                        onChange={(e) => updateChoice(index, 'text', e.target.value)}
                        placeholder="ข้อความตัวเลือก..."
                        className="w-full px-3 py-2 text-sm outline-none"
                        style={{
                          background: theme.colors.cardBg,
                          color: theme.colors.textPrimary,
                          border: `2px solid ${theme.colors.cardBorder}`,
                        }}
                      />
                    </div>

                    <div>
                      <label
                        className="block text-xs font-bold mb-2"
                        style={{ color: theme.colors.textSecondary }}
                      >
                        ผลกระทบ
                      </label>
                      <div className="grid grid-cols-5 gap-2">
                        {[
                          { key: 'economy', label: 'ศก.', color: theme.colors.statEconomy },
                          { key: 'qualityOfLife', label: 'สุข', color: theme.colors.statQuality },
                          { key: 'environment', label: 'โลก', color: theme.colors.statEnvironment },
                          { key: 'inequality', label: 'เหลื่อม', color: theme.colors.statInequality },
                          { key: 'stability', label: 'มั่น', color: theme.colors.statStability },
                        ].map((stat) => (
                          <div key={stat.key}>
                            <label
                              className="block text-[10px] text-center mb-1"
                              style={{ color: stat.color }}
                            >
                              {stat.label}
                            </label>
                            <input
                              type="number"
                              value={choice.effects[stat.key as keyof Choice['effects']]}
                              onChange={(e) => updateEffect(index, stat.key as keyof Choice['effects'], parseInt(e.target.value) || 0)}
                              className="w-full px-1 py-1 text-center text-sm outline-none"
                              style={{
                                background: theme.colors.cardBg,
                                color: theme.colors.textPrimary,
                                border: `2px solid ${stat.color}`,
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
