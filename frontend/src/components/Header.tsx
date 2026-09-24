import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useScrollTo } from '@/hooks/use-animation';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const scrollTo = useScrollTo();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--color-bg-primary)]/95 backdrop-blur-md border-b border-[var(--color-border)]'
          : 'bg-transparent'
      }`}
    >
      <div className="container-main flex items-center justify-between h-16 md:h-[72px]">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 rounded-lg bg-[var(--color-accent)] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.805-2.424 1.807-2.424.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.499 1.806 1.48 1.806 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.282a.3.3 0 01.069.288l-.278 1.133c-.044.183-.146.222-.337.134-1.256-.585-2.042-2.42-2.042-3.896 0-3.174 2.307-6.088 6.65-6.088 3.493 0 6.206 2.49 6.206 5.815 0 3.469-2.188 6.262-5.224 6.262-1.02 0-1.98-.53-2.308-1.157l-.628 2.392c-.227.874-.84 1.97-1.252 2.636A10.003 10.003 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"
                fill="white"
              />
            </svg>
          </div>
          <span className="text-lg font-semibold tracking-tight">PinDown</span>
        </a>

        {/* Navigation — Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollTo('how-it-works')}
            className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-200"
          >
            How it works
          </button>
          <button
            onClick={() => scrollTo('features')}
            className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-200"
          >
            Features
          </button>
          <button
            onClick={() => scrollTo('privacy')}
            className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-200"
          >
            Privacy
          </button>
        </nav>

        {/* CTA */}
        <button
          onClick={() => scrollTo('hero')}
          className="hidden md:flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-[var(--radius-md)] bg-[var(--color-text-primary)] text-[var(--color-text-inverse)] hover:bg-[var(--color-bg-dark-secondary)] transition-all duration-200 hover:gap-3"
        >
          Open Tool
          <ArrowRight size={14} />
        </button>
      </div>
    </header>
  );
}
