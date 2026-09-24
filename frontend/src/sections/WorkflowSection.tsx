import { useInView } from '@/hooks/use-animation';
import { ArrowDown, Check, Download, Play, Search } from 'lucide-react';

export function WorkflowSection() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-[var(--spacing-section-sm)] md:py-[var(--spacing-section)]">
      <div ref={ref} className="container-main">
        <div
          className={`text-center mb-14 md:mb-20 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="eyebrow">Workflow</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[var(--color-text-primary)]">
            From Pin to file{' '}
            <span className="text-[var(--color-text-tertiary)]">in seconds.</span>
          </h2>
        </div>

        {/* Vertical workflow */}
        <div className="max-w-md mx-auto space-y-0">
          {/* Step 1: Pinterest Pin */}
          <WorkflowCard
            isInView={isInView}
            delay={0}
            icon={
              <div className="w-8 h-8 rounded-lg bg-[var(--color-accent)] flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.805-2.424 1.807-2.424.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.499 1.806 1.48 1.806 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.282a.3.3 0 01.069.288l-.278 1.133c-.044.183-.146.222-.337.134-1.256-.585-2.042-2.42-2.042-3.896 0-3.174 2.307-6.088 6.65-6.088 3.493 0 6.206 2.49 6.206 5.815 0 3.469-2.188 6.262-5.224 6.262-1.02 0-1.98-.53-2.308-1.157l-.628 2.392c-.227.874-.84 1.97-1.252 2.636A10.003 10.003 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
              </div>
            }
            title="Pinterest Pin"
            subtitle="https://pinterest.com/pin/..."
          />

          <WorkflowConnector isInView={isInView} delay={150} />

          {/* Step 2: PinDown */}
          <WorkflowCard
            isInView={isInView}
            delay={200}
            icon={
              <div className="w-8 h-8 rounded-lg bg-[var(--color-text-primary)] flex items-center justify-center">
                <Search size={14} className="text-white" />
              </div>
            }
            title="PinDown"
            subtitle="Resolving media..."
          />

          <WorkflowConnector isInView={isInView} delay={350} />

          {/* Step 3: Video Preview */}
          <WorkflowCard
            isInView={isInView}
            delay={400}
            icon={
              <div className="w-8 h-8 rounded-lg bg-[var(--color-bg-dark)] flex items-center justify-center">
                <Play size={14} className="text-white ml-0.5" fill="currentColor" />
              </div>
            }
            title="Video Preview"
            subtitle="1080 × 1920 · MP4 · 00:14"
          />

          <WorkflowConnector isInView={isInView} delay={550} />

          {/* Step 4: Downloaded file */}
          <div
            className={`bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)] p-5 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: isInView ? '600ms' : '0ms' }}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-[var(--radius-md)] bg-green-50 flex items-center justify-center">
                <Check size={18} className="text-[var(--color-success)]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[var(--color-text-primary)]">video.mp4</p>
                <p className="text-xs text-[var(--color-text-tertiary)]">MP4 · 1080 × 1920 · Download complete</p>
              </div>
              <Download size={16} className="text-[var(--color-success)] flex-shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkflowCard({
  isInView,
  delay,
  icon,
  title,
  subtitle,
}: {
  isInView: boolean;
  delay: number;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div
      className={`bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)] p-5 transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
      style={{ transitionDelay: isInView ? `${delay}ms` : '0ms' }}
    >
      <div className="flex items-center gap-4">
        {icon}
        <div>
          <p className="text-sm font-semibold text-[var(--color-text-primary)]">{title}</p>
          <p className="text-xs text-[var(--color-text-tertiary)]">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}

function WorkflowConnector({ isInView, delay }: { isInView: boolean; delay: number }) {
  return (
    <div
      className={`flex justify-center py-2 transition-all duration-500 ${
        isInView ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ transitionDelay: isInView ? `${delay}ms` : '0ms' }}
    >
      <ArrowDown size={16} className="text-[var(--color-text-muted)]" />
    </div>
  );
}
