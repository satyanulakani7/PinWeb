import { useInView } from '@/hooks/use-animation';
import { Search, Download, Play, Monitor, Clock, Film } from 'lucide-react';

export function ShowcaseSection() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-[var(--spacing-section-sm)] md:py-[var(--spacing-section)]">
      <div ref={ref} className="container-main">
        <div
          className={`text-center mb-14 md:mb-20 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="eyebrow">Product</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[var(--color-text-primary)]">
            Everything you need.{' '}
            <span className="text-[var(--color-text-tertiary)]">Nothing you don't.</span>
          </h2>
        </div>

        {/* Browser mockup */}
        <div
          className={`max-w-4xl mx-auto transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          <div className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)] md:rounded-[var(--radius-2xl)] overflow-hidden shadow-[var(--shadow-xl)]">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-5 py-3.5 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--color-border)]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--color-border)]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--color-border)]" />
              </div>
              <div className="flex-1 mx-4">
                <div className="max-w-xs mx-auto bg-[var(--color-bg-primary)] rounded-md px-3 py-1.5 text-xs text-[var(--color-text-muted)] text-center border border-[var(--color-border-light)]">
                  pindown.app
                </div>
              </div>
            </div>

            {/* App content */}
            <div className="p-6 md:p-10 lg:p-14">
              {/* Mini header */}
              <div className="flex items-center gap-2 mb-10">
                <div className="w-6 h-6 rounded-md bg-[var(--color-accent)] flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.805-2.424 1.807-2.424.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.499 1.806 1.48 1.806 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.282a.3.3 0 01.069.288l-.278 1.133c-.044.183-.146.222-.337.134-1.256-.585-2.042-2.42-2.042-3.896 0-3.174 2.307-6.088 6.65-6.088 3.493 0 6.206 2.49 6.206 5.815 0 3.469-2.188 6.262-5.224 6.262-1.02 0-1.98-.53-2.308-1.157l-.628 2.392c-.227.874-.84 1.97-1.252 2.636A10.003 10.003 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold">PinDown</span>
              </div>

              {/* Mini headline */}
              <h3 className="text-xl md:text-2xl font-semibold mb-6 text-[var(--color-text-primary)]">
                Download Pinterest videos
              </h3>

              {/* Mini input */}
              <div className="flex items-center gap-0 mb-8 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-md)] overflow-hidden">
                <div className="pl-4 text-[var(--color-text-muted)]">
                  <Search size={16} />
                </div>
                <div className="flex-1 px-3 py-3 text-sm text-[var(--color-text-muted)]">
                  https://pinterest.com/pin/123456789/
                </div>
                <div className="px-2 py-1.5">
                  <span className="inline-block px-4 py-2 bg-[var(--color-accent)] text-white text-xs font-medium rounded-md">
                    Fetch video
                  </span>
                </div>
              </div>

              {/* Mini resolved card */}
              <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden">
                <div className="aspect-video bg-[var(--color-bg-dark)] relative flex items-center justify-center max-h-56">
                  {/* Faux video gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-bg-dark)] via-[#2a2825] to-[var(--color-bg-dark)]" />
                  <div className="relative w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                    <Play size={20} className="text-[var(--color-text-primary)] ml-0.5" fill="currentColor" />
                  </div>
                </div>
                <div className="p-5">
                  <p className="font-medium text-sm mb-3 text-[var(--color-text-primary)]">Beautiful sunset timelapse over the ocean</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <MiniChip icon={<Monitor size={11} />} label="1080 × 1920" />
                    <MiniChip icon={<Film size={11} />} label="MP4" />
                    <MiniChip icon={<Clock size={11} />} label="00:14" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-[var(--color-accent)] text-white text-xs font-medium rounded-md">
                      <Download size={12} />
                      Download MP4
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MiniChip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] text-[11px] font-medium text-[var(--color-text-secondary)]">
      {icon}
      {label}
    </span>
  );
}
