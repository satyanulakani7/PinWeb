import { useInView } from '@/hooks/use-animation';
import { ClipboardPaste, Eye, Download } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Paste',
    description: 'Paste a publicly accessible Pinterest Pin URL into the input field.',
    icon: ClipboardPaste,
  },
  {
    number: '02',
    title: 'Preview',
    description: 'PinDown resolves the available video and displays its metadata for confirmation.',
    icon: Eye,
  },
  {
    number: '03',
    title: 'Download',
    description: 'Download the available video directly to your device with one click.',
    icon: Download,
  },
];

export function SolutionSection() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="how-it-works"
      className="py-[var(--spacing-section-sm)] md:py-[var(--spacing-section)] bg-[var(--color-bg-secondary)]"
    >
      <div ref={ref} className="container-main">
        <div
          className={`text-center mb-16 md:mb-20 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="eyebrow">The Solution</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[var(--color-text-primary)]">
            One link. One preview.{' '}
            <span className="text-[var(--color-text-tertiary)]">One download.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className={`relative bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)] p-7 md:p-8 transition-all duration-700 ${
                  isInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: isInView ? `${i * 120}ms` : '0ms' }}
              >
                {/* Step number */}
                <span className="text-xs font-mono font-semibold text-[var(--color-text-muted)] tracking-widest mb-5 block">
                  {step.number}
                </span>

                {/* Icon */}
                <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border border-[var(--color-border-light)] flex items-center justify-center mb-5">
                  <Icon size={18} className="text-[var(--color-text-secondary)]" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-2">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {step.description}
                </p>

                {/* Connection line on desktop */}
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-px bg-[var(--color-border)]" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
