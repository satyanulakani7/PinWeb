import { useState, useRef, useCallback } from 'react';
import { Download, Play, RotateCcw, Check, Clock, Monitor, Film, FileVideo } from 'lucide-react';
import type { MediaInfo } from '@/lib/api';
import { getDownloadUrl } from '@/lib/api';

interface VideoPreviewProps {
  media: MediaInfo;
  downloadId: string | null;
  onReset: () => void;
  onDownloading: () => void;
  onSuccess: () => void;
}

/**
 * Format seconds to MM:SS display.
 */
function formatDuration(seconds?: number): string {
  if (!seconds) return '--:--';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Format resolution display.
 */
function formatResolution(width?: number, height?: number): string {
  if (!width || !height) return 'Unknown';
  return `${width} × ${height}`;
}

export function VideoPreview({ media, downloadId, onReset, onDownloading, onSuccess }: VideoPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = useCallback(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  }, [isPlaying]);

  const handleDownload = useCallback(() => {
    if (!downloadId) return;
    onDownloading();

    const link = document.createElement('a');
    link.href = getDownloadUrl(downloadId);
    link.download = '';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Show success after brief delay
    setTimeout(() => {
      setDownloaded(true);
      onSuccess();
    }, 1500);
  }, [downloadId, onDownloading, onSuccess]);

  const isVertical = (media.height || 0) > (media.width || 0);

  return (
    <div className="w-full max-w-2xl mx-auto animate-scale-in">
      <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)] md:rounded-[var(--radius-2xl)] overflow-hidden shadow-[var(--shadow-lg)]">
        {/* Video/Thumbnail Area */}
        <div
          className={`relative bg-[var(--color-bg-dark)] ${
            isVertical ? 'aspect-[9/16] max-h-[480px]' : 'aspect-video'
          } mx-auto overflow-hidden`}
        >
          {media.thumbnailUrl ? (
            <>
              <video
                ref={videoRef}
                src={downloadId ? getDownloadUrl(downloadId) : undefined}
                poster={media.thumbnailUrl}
                className="w-full h-full object-contain"
                playsInline
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                preload="none"
              />
              {!isPlaying && (
                <button
                  onClick={handlePlay}
                  className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors duration-200 group"
                  aria-label="Play video"
                >
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/95 flex items-center justify-center shadow-[var(--shadow-xl)] group-hover:scale-105 transition-transform duration-200">
                    <Play
                      size={28}
                      className="text-[var(--color-text-primary)] ml-1"
                      fill="currentColor"
                    />
                  </div>
                </button>
              )}
            </>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <FileVideo size={48} className="text-[var(--color-text-muted)]" />
            </div>
          )}
        </div>

        {/* Metadata */}
        <div className="p-5 md:p-6 space-y-4">
          {/* Title */}
          {media.title && (
            <h3 className="text-lg md:text-xl font-semibold text-[var(--color-text-primary)] leading-snug line-clamp-2">
              {media.title}
            </h3>
          )}

          {/* Metadata chips */}
          <div className="flex flex-wrap gap-2">
            {media.width && media.height && (
              <MetaChip icon={<Monitor size={13} />} label={formatResolution(media.width, media.height)} />
            )}
            {media.format && (
              <MetaChip icon={<Film size={13} />} label={media.format.toUpperCase()} />
            )}
            {media.duration && (
              <MetaChip icon={<Clock size={13} />} label={formatDuration(media.duration)} />
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={handleDownload}
              disabled={!downloadId || downloaded}
              className={`
                flex-1 inline-flex items-center justify-center gap-2.5
                px-6 py-3.5 rounded-[var(--radius-md)]
                font-medium text-[15px]
                transition-all duration-200
                ${
                  downloaded
                    ? 'bg-[var(--color-success)] text-white cursor-default'
                    : 'bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)] active:scale-[0.98]'
                }
                disabled:opacity-50 disabled:cursor-not-allowed
              `}
              id="download-button"
            >
              {downloaded ? (
                <>
                  <Check size={18} />
                  Download Complete
                </>
              ) : (
                <>
                  <Download size={18} />
                  Download {media.format?.toUpperCase() || 'MP4'}
                </>
              )}
            </button>

            <button
              onClick={onReset}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[var(--radius-md)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-text-tertiary)] font-medium text-[15px] transition-all duration-200"
            >
              <RotateCcw size={16} />
              Fetch another
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Small metadata chip component */
function MetaChip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--color-bg-secondary)] border border-[var(--color-border-light)] text-xs font-medium text-[var(--color-text-secondary)]">
      {icon}
      {label}
    </span>
  );
}
