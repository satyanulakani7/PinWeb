import { useInView } from '@/hooks/use-animation';

export function ProblemSection() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-[var(--spacing-section-sm)] md:py-[var(--spacing-section)]">
      <div
        ref={ref}
        className={`container-main max-w-3xl text-center transition-all duration-700 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <span className="eyebrow">The Problem</span>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[var(--color-text-primary)] mb-6">
          Saving a Pinterest video shouldn't feel{' '}
          <span className="text-[var(--color-text-tertiary)]">complicated.</span>
        </h2>

        <p className="text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed mb-12 max-w-2xl mx-auto">
          Most tools make you wade through ads, redirects, popups, and confusing interfaces
          just to save a single video. It doesn't have to be that way.
        </p>

        {/* Reduced flow */}
        <div className="flex items-center justify-center gap-3 md:gap-6">
          {['Paste', 'Preview', 'Download'].map((step, i) => (
            <div key={step} className="flex items-center gap-3 md:gap-6">
              <span className="text-lg md:text-2xl font-semibold text-[var(--color-text-primary)]">
                {step}
              </span>
              {i < 2 && (
                <span className="text-[var(--color-text-muted)] text-2xl md:text-3xl font-light">→</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
