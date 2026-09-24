import { useScrollTo } from '@/hooks/use-animation';

export function Footer() {
  const scrollTo = useScrollTo();

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-primary)]">
      <div className="container-main py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-[var(--color-accent)] flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.805-2.424 1.807-2.424.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.499 1.806 1.48 1.806 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.282a.3.3 0 01.069.288l-.278 1.133c-.044.183-.146.222-.337.134-1.256-.585-2.042-2.42-2.042-3.896 0-3.174 2.307-6.088 6.65-6.088 3.493 0 6.206 2.49 6.206 5.815 0 3.469-2.188 6.262-5.224 6.262-1.02 0-1.98-.53-2.308-1.157l-.628 2.392c-.227.874-.84 1.97-1.252 2.636A10.003 10.003 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
              </div>
              <span className="text-base font-semibold">PinDown</span>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
              A simple tool for downloading publicly accessible Pinterest videos.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-12 md:gap-16">
            <div>
              <h4 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-4">
                Product
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <button
                    onClick={() => scrollTo('how-it-works')}
                    className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                  >
                    How it works
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollTo('features')}
                    className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                  >
                    Features
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wider mb-4">
                Legal
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <button
                    onClick={() => scrollTo('privacy')}
                    className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                  >
                    Privacy
                  </button>
                </li>
                <li>
                  <span className="text-sm text-[var(--color-text-secondary)]">
                    Terms
                  </span>
                </li>
                <li>
                  <span className="text-sm text-[var(--color-text-secondary)]">
                    Contact
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[var(--color-border-light)] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-[var(--color-text-muted)]">
            © 2026 PinDown
          </p>
          <p className="text-xs text-[var(--color-text-muted)]">
            Intended for publicly accessible content only.
          </p>
        </div>
      </div>
    </footer>
  );
}
