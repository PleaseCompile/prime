import { useState } from 'react';
import type { GameEvent } from '@/types/game';
import { ScrollText, Newspaper, X, ZoomIn } from 'lucide-react';
import type { Theme } from '@/types/theme';

interface EventCardProps {
  event: GameEvent | null;
  theme: Theme;
  isNeon: boolean;
}

// Placeholder image when no image is available
const PLACEHOLDER_IMAGE = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="600" height="300" viewBox="0 0 600 300"%3E%3Crect fill="%23374151" width="600" height="300"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%239ca3af" font-family="sans-serif" font-size="20"%3ENo Image%3C/text%3E%3C/svg%3E';

export function EventCard({ event, theme, isNeon }: EventCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!event) {
    return (
      <div
        className="w-full pixel-card flex items-center justify-center"
        style={{
          background: theme.colors.cardBg,
          borderColor: theme.colors.cardBorder,
          boxShadow: `6px 6px 0 ${theme.colors.cardShadow}`,
          minHeight: '400px'
        }}
      >
        <div
          className="flex flex-col items-center gap-3"
          style={{ color: theme.colors.textMuted }}
        >
          <ScrollText className="w-12 h-12 animate-pulse" />
          <p className="font-medium text-sm">กำลังโหลดเหตุการณ์...</p>
        </div>
      </div>
    );
  }

  // Use imageUrl from database, fallback to placeholder
  const imageUrl = event.imageUrl || PLACEHOLDER_IMAGE;

  return (
    <>
      <div
        className="w-full overflow-hidden pixel-card"
        style={{
          background: theme.colors.cardBg,
          borderColor: theme.colors.cardBorder,
          boxShadow: `6px 6px 0 ${theme.colors.cardShadow}`
        }}
      >
        {/* Image - clickable to open modal */}
        <div
          className="relative cursor-pointer group"
          style={{ borderBottom: `4px solid ${theme.colors.cardBorder}` }}
          onClick={() => setIsModalOpen(true)}
        >
          <img
            src={imageUrl}
            alt={event.title}
            className="w-full h-auto object-contain"
            style={{
              imageRendering: 'auto',
              maxHeight: '280px',
              minHeight: '180px',
              objectFit: 'contain',
              background: theme.colors.bgSecondary || '#1a1a2e'
            }}
          />

          {/* Hover overlay */}
          <div
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{ background: 'rgba(0,0,0,0.5)' }}
          >
            <ZoomIn className="w-10 h-10 text-white" />
          </div>

          {/* News badge */}
          <div className="absolute top-3 left-3">
            <span
              className="font-bold text-xs px-3 py-1 flex items-center gap-1"
              style={{
                background: theme.colors.danger,
                color: '#FFFFFF',
                border: `2px solid ${theme.colors.textPrimary}`,
                boxShadow: isNeon ? `0 0 15px ${theme.colors.danger}` : `2px 2px 0 ${theme.colors.cardShadow}`
              }}
            >
              <Newspaper className="w-3 h-3" />
              BREAKING NEWS
            </span>
          </div>

          {/* Click hint */}
          <div className="absolute bottom-2 right-2 opacity-60 group-hover:opacity-100 transition-opacity">
            <span
              className="text-xs px-2 py-1 rounded"
              style={{
                background: 'rgba(0,0,0,0.7)',
                color: '#fff'
              }}
            >
              คลิกเพื่อดูรูปใหญ่
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h2
            className="text-lg font-bold mb-3 leading-tight"
            style={{ color: theme.colors.textPrimary }}
          >
            {event.title}
          </h2>
          <p
            className="leading-relaxed text-sm"
            style={{ color: theme.colors.textSecondary }}
          >
            {event.description}
          </p>
        </div>
      </div>

      {/* Modal for full image view */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.85)' }}
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] overflow-auto pixel-card"
            style={{
              background: theme.colors.cardBg,
              borderColor: theme.colors.cardBorder,
              boxShadow: `8px 8px 0 ${theme.colors.cardShadow}`
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full transition-colors hover:bg-black/30"
              style={{
                background: theme.colors.danger,
                color: '#FFFFFF',
                border: `2px solid ${theme.colors.textPrimary}`
              }}
            >
              <X className="w-5 h-5" />
            </button>

            {/* Full image */}
            <div style={{ background: theme.colors.bgSecondary || '#1a1a2e' }}>
              <img
                src={imageUrl}
                alt={event.title}
                className="w-full h-auto"
                style={{
                  maxHeight: '60vh',
                  objectFit: 'contain'
                }}
              />
            </div>

            {/* Modal content */}
            <div className="p-6">
              {/* News badge */}
              <div className="mb-4">
                <span
                  className="font-bold text-xs px-3 py-1 inline-flex items-center gap-1"
                  style={{
                    background: theme.colors.danger,
                    color: '#FFFFFF',
                    border: `2px solid ${theme.colors.textPrimary}`,
                    boxShadow: isNeon ? `0 0 15px ${theme.colors.danger}` : `2px 2px 0 ${theme.colors.cardShadow}`
                  }}
                >
                  <Newspaper className="w-3 h-3" />
                  BREAKING NEWS
                </span>
              </div>

              <h2
                className="text-xl md:text-2xl font-bold mb-4 leading-tight"
                style={{ color: theme.colors.textPrimary }}
              >
                {event.title}
              </h2>
              <p
                className="leading-relaxed text-sm md:text-base"
                style={{ color: theme.colors.textSecondary }}
              >
                {event.description}
              </p>

              {/* Close button at bottom */}
              <div className="mt-6 text-center">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2 font-bold text-sm transition-transform hover:scale-105"
                  style={{
                    background: theme.colors.accentPrimary,
                    color: theme.colors.textPrimary,
                    border: `3px solid ${theme.colors.cardBorder}`,
                    boxShadow: `3px 3px 0 ${theme.colors.cardShadow}`
                  }}
                >
                  ปิด
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
