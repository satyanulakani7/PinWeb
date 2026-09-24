import { useInView } from '@/hooks/use-animation';
import { Lock, Trash2, Eye, Server, UserX } from 'lucide-react';

const PRIVACY_POINTS = [
  { icon: UserX, text: 'No account required' },
  { icon: Eye, text: 'Minimal data collection' },
  { icon: Server, text: 'Temporary processing only' },
  { icon: Trash2, text: 'Automatic cleanup of temporary files' },
  { icon: Lock, text: 'Public content only' },
];

export function PrivacySection() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="privacy"
      className="py-[var(--spacing-section-sm)] md:py-[var(--spacing-section)]"
    >
      <div ref={ref} className="container-main max-w-3xl">
        <div
          className={`text-center mb-12 md:mb-16 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="eyebrow">Private by Design</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[var(--color-text-primary)] mb-4">
            Your download should{' '}
            <span className="text-[var(--color-text-tertiary)]">stay simple.</span>
          </h2>
          <p className="text-base text-[var(--color-text-secondary)] max-w-lg mx-auto">
            PinDown processes your request and gets out of the way. No tracking, no profiles, no unnecessary data.
          </p>
        </div>

        {/* Privacy points */}
        <div
          className={`bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)] p-6 md:p-8 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          <div className="space-y-4">
            {PRIVACY_POINTS.map((point, i) => {
              const Icon = point.icon;
              return (
                <div
                  key={i}
                  className="flex items-center gap-4 py-3 border-b border-[var(--color-border-light)] last:border-0 last:pb-0 first:pt-0"
                >
                  <div className="w-8 h-8 rounded-[var(--radius-sm)] bg-[var(--color-bg-secondary)] flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-[var(--color-text-secondary)]" />
                  </div>
                  <span className="text-sm text-[var(--color-text-primary)] font-medium">
                    {point.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legal note */}
        <p
          className={`text-xs text-[var(--color-text-tertiary)] text-center mt-8 max-w-lg mx-auto leading-relaxed transition-all duration-700 ${
            isInView ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          This tool is intended for publicly accessible content that you have permission to download or reuse.
          Downloading or reusing content may be subject to copyright law and platform terms of service.
          Not all Pinterest content is free to reuse.
        </p>
      </div>
    </section>
  );
}
