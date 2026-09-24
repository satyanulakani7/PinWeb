import { useInView } from '@/hooks/use-animation';
import { UrlInput } from '@/components/UrlInput';
import { usePinResolver } from '@/hooks/use-pin-resolver';
import { useScrollTo } from '@/hooks/use-animation';

export function CtaSection() {
  const { ref, isInView } = useInView();
  const { state, resolve } = usePinResolver();
  const scrollTo = useScrollTo();

  const handleSubmit = (url: string) => {
    // Scroll to hero where the main resolver lives
    scrollTo('hero');
    // Small delay to let scroll finish, then resolve
    setTimeout(() => resolve(url), 500);
  };

  return (
    <section className="py-[var(--spacing-section-sm)] md:py-[var(--spacing-section)] bg-[var(--color-bg-secondary)]">
      <div ref={ref} className="container-main max-w-2xl">
        <div
          className={`text-center transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[var(--color-text-primary)] mb-4">
            Ready to save a Pin?
          </h2>
          <p className="text-base text-[var(--color-text-secondary)] mb-10">
            Paste a public Pinterest video link and get started.
          </p>

          <UrlInput onSubmit={handleSubmit} state={state} compact />
        </div>
      </div>
    </section>
  );
}
