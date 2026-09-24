import { useInView } from '@/hooks/use-animation';
import { Zap, Eye, FileDown, Smartphone, UserX, Shield } from 'lucide-react';

const FEATURES = [
  {
    icon: Zap,
    title: 'Fast resolution',
    description: 'Resolve supported public Pins without unnecessary steps or delays.',
  },
  {
    icon: Eye,
    title: 'Video preview',
    description: 'Confirm the correct video before downloading with a full preview.',
  },
  {
    icon: FileDown,
    title: 'Clean downloads',
    description: 'Download supported media in a convenient format, no extra software needed.',
  },
  {
    icon: Smartphone,
    title: 'Mobile ready',
    description: 'Designed from the ground up for phones, tablets, and desktops.',
  },
  {
    icon: UserX,
    title: 'No account required',
    description: 'Keep the basic workflow frictionless. No signup, no login.',
  },
  {
    icon: Shield,
    title: 'Privacy focused',
    description: 'Minimize unnecessary storage and data collection. Your downloads stay yours.',
  },
];

export function FeaturesSection() {
  const { ref, isInView } = useInView();

  return (
    <section
      id="features"
      className="py-[var(--spacing-section-sm)] md:py-[var(--spacing-section)] bg-[var(--color-bg-secondary)]"
    >
      <div ref={ref} className="container-main">
        <div
          className={`text-center mb-14 md:mb-20 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="eyebrow">Features</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[var(--color-text-primary)]">
            Built around{' '}
            <span className="text-[var(--color-text-tertiary)]">the download.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 max-w-5xl mx-auto">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-xl)] p-6 md:p-7 hover:border-[var(--color-text-muted)] hover:shadow-[var(--shadow-md)] transition-all duration-500 ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: isInView ? `${i * 80}ms` : '0ms' }}
              >
                {/* Icon */}
                <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border border-[var(--color-border-light)] flex items-center justify-center mb-5 group-hover:bg-[var(--color-accent-muted)] group-hover:border-[var(--color-accent)]/20 transition-colors duration-300">
                  <Icon
                    size={18}
                    className="text-[var(--color-text-secondary)] group-hover:text-[var(--color-accent)] transition-colors duration-300"
                  />
                </div>

                {/* Title */}
                <h3 className="text-base font-semibold text-[var(--color-text-primary)] mb-2">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
