import { useInView } from '@/hooks/use-animation';
import { Search, Play, Download } from 'lucide-react';

export function MobileShowcase() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-[var(--spacing-section-sm)] md:py-[var(--spacing-section)] bg-[var(--color-bg-secondary)]">
      <div ref={ref} className="container-main">
        <div
          className={`text-center mb-14 md:mb-20 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="eyebrow">Mobile</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[var(--color-text-primary)]">
            Built for the way{' '}
            <span className="text-[var(--color-text-tertiary)]">people save.</span>
          </h2>
        </div>

        {/* Three phone mockups */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 lg:gap-12 max-w-4xl mx-auto">
          {/* Phone 1: Paste URL */}
          <PhoneMockup isInView={isInView} delay={0}>
            <div className="p-4 pt-10 space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-5 h-5 rounded bg-[var(--color-accent)] flex items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.805-2.424 1.807-2.424.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.499 1.806 1.48 1.806 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.282a.3.3 0 01.069.288l-.278 1.133c-.044.183-.146.222-.337.134-1.256-.585-2.042-2.42-2.042-3.896 0-3.174 2.307-6.088 6.65-6.088 3.493 0 6.206 2.49 6.206 5.815 0 3.469-2.188 6.262-5.224 6.262-1.02 0-1.98-.53-2.308-1.157l-.628 2.392c-.227.874-.84 1.97-1.252 2.636A10.003 10.003 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                  </svg>
                </div>
                <span className="text-[10px] font-semibold">PinDown</span>
              </div>
              <p className="text-xs font-semibold text-[var(--color-text-primary)]">Download Pinterest videos</p>
              <div className="flex items-center bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg overflow-hidden">
                <Search size={12} className="text-[var(--color-text-muted)] ml-2.5" />
                <div className="flex-1 px-2 py-2.5 text-[9px] text-[var(--color-text-muted)]">
                  Paste Pinterest URL
                </div>
              </div>
              <div className="bg-[var(--color-accent)] text-white text-[10px] font-medium text-center py-2.5 rounded-lg">
                Fetch video
              </div>
              <p className="text-[8px] text-[var(--color-text-muted)] text-center">
                Public Pins only · No account required
              </p>
            </div>
          </PhoneMockup>

          {/* Phone 2: Preview */}
          <PhoneMockup isInView={isInView} delay={150}>
            <div className="pt-8">
              <div className="aspect-[9/12] bg-[var(--color-bg-dark)] relative flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-[#2a2825] to-[var(--color-bg-dark)]" />
                <div className="relative w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                  <Play size={16} className="text-[var(--color-text-primary)] ml-0.5" fill="currentColor" />
                </div>
              </div>
              <div className="p-3 space-y-2">
                <p className="text-[10px] font-semibold line-clamp-1">Beautiful sunset timelapse</p>
                <div className="flex gap-1.5">
                  <span className="text-[8px] px-1.5 py-0.5 bg-[var(--color-bg-secondary)] rounded text-[var(--color-text-secondary)]">1080×1920</span>
                  <span className="text-[8px] px-1.5 py-0.5 bg-[var(--color-bg-secondary)] rounded text-[var(--color-text-secondary)]">MP4</span>
                  <span className="text-[8px] px-1.5 py-0.5 bg-[var(--color-bg-secondary)] rounded text-[var(--color-text-secondary)]">00:14</span>
                </div>
              </div>
            </div>
          </PhoneMockup>

          {/* Phone 3: Download complete */}
          <PhoneMockup isInView={isInView} delay={300}>
            <div className="p-4 pt-10 flex flex-col items-center justify-center h-full space-y-4">
              <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center">
                <Download size={24} className="text-[var(--color-success)]" />
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold text-[var(--color-text-primary)] mb-1">Download Complete</p>
                <p className="text-[9px] text-[var(--color-text-tertiary)]">video.mp4 · 1080 × 1920</p>
              </div>
              <div className="w-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg p-3 flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-[var(--color-accent-muted)] flex items-center justify-center">
                  <Play size={10} className="text-[var(--color-accent)] ml-px" fill="currentColor" />
                </div>
                <div className="flex-1">
                  <p className="text-[9px] font-medium text-[var(--color-text-primary)]">video.mp4</p>
                  <p className="text-[8px] text-[var(--color-text-muted)]">MP4 · Saved to device</p>
                </div>
              </div>
            </div>
          </PhoneMockup>
        </div>
      </div>
    </section>
  );
}

function PhoneMockup({
  isInView,
  delay,
  children,
}: {
  isInView: boolean;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`w-52 md:w-48 lg:w-56 transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: isInView ? `${delay}ms` : '0ms' }}
    >
      <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[24px] overflow-hidden shadow-[var(--shadow-lg)] aspect-[9/17]">
        {/* Phone notch */}
        <div className="flex justify-center pt-2">
          <div className="w-16 h-1 rounded-full bg-[var(--color-border)]" />
        </div>
        {children}
      </div>
    </div>
  );
}
