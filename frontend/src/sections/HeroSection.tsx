import { UrlInput } from '@/components/UrlInput';
import { VideoPreview } from '@/components/VideoPreview';
import { ErrorDisplay } from '@/components/ErrorDisplay';
import { usePinResolver } from '@/hooks/use-pin-resolver';

export function HeroSection() {
  const { state, media, downloadId, error, resolve, reset, setDownloading, setSuccess } = usePinResolver();
  const showResult = state === 'ready' || state === 'downloading' || state === 'success';
  const showError = state === 'error' && error;

  return (
    <section
      id="hero"
      className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden"
    >
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg-secondary)] via-[var(--color-bg-primary)] to-[var(--color-bg-primary)] pointer-events-none" />

      {/* Decorative elements */}
      <div className="absolute top-20 right-[10%] w-72 h-72 rounded-full bg-[var(--color-accent)]/[0.03] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-[5%] w-96 h-96 rounded-full bg-[var(--color-bg-tertiary)]/50 blur-3xl pointer-events-none" />

      <div className="container-main relative">
        {/* Eyebrow */}
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-accent-muted)] text-[var(--color-accent)] text-xs font-semibold tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
            Pinterest Video Downloader
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-center text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-semibold tracking-tight leading-[1.08] text-[var(--color-text-primary)] max-w-4xl mx-auto mb-6">
          Download Pinterest videos{' '}
          <span className="text-[var(--color-text-tertiary)]">without the clutter.</span>
        </h1>

        {/* Subheading */}
        <p className="text-center text-base md:text-lg text-[var(--color-text-secondary)] max-w-xl mx-auto mb-10 leading-relaxed">
          Paste a public Pinterest Pin link, preview the video, and download the available media in seconds.
        </p>

        {/* Input / Result / Error */}
        <div className="max-w-2xl mx-auto">
          {showResult && media ? (
            <VideoPreview
              media={media}
              downloadId={downloadId}
              onReset={reset}
              onDownloading={setDownloading}
              onSuccess={setSuccess}
            />
          ) : showError ? (
            <div className="space-y-4">
              <ErrorDisplay message={error} onRetry={reset} />
              <div className="pt-2">
                <UrlInput onSubmit={resolve} state={state} />
              </div>
            </div>
          ) : (
            <UrlInput onSubmit={resolve} state={state} />
          )}
        </div>
      </div>
    </section>
  );
}
