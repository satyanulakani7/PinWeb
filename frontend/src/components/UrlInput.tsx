import { useState, type FormEvent } from 'react';
import { Search, Loader2 } from 'lucide-react';
import type { AppState } from '@/hooks/use-pin-resolver';

interface UrlInputProps {
  onSubmit: (url: string) => void;
  state: AppState;
  defaultValue?: string;
  compact?: boolean;
}

const STATE_LABELS: Partial<Record<AppState, string>> = {
  validating: 'Validating...',
  fetching: 'Fetching Pin...',
  resolving: 'Resolving media...',
};

export function UrlInput({ onSubmit, state, defaultValue = '', compact = false }: UrlInputProps) {
  const [url, setUrl] = useState(defaultValue);
  const isLoading = ['validating', 'fetching', 'resolving'].includes(state);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isLoading && url.trim()) {
      onSubmit(url.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div
        className={`
          relative flex items-center w-full
          bg-[var(--color-bg-card)] border border-[var(--color-border)]
          transition-all duration-300
          ${compact ? 'rounded-[var(--radius-md)]' : 'rounded-[var(--radius-lg)] md:rounded-[var(--radius-xl)]'}
          ${compact ? 'shadow-[var(--shadow-sm)]' : 'shadow-[var(--shadow-md)]'}
          focus-within:border-[var(--color-text-tertiary)]
          focus-within:shadow-[var(--shadow-lg)]
          hover:shadow-[var(--shadow-lg)]
        `}
      >
        {/* Search icon */}
        <div className={`flex-shrink-0 text-[var(--color-text-muted)] ${compact ? 'pl-3' : 'pl-4 md:pl-6'}`}>
          <Search size={compact ? 16 : 20} />
        </div>

        {/* Input */}
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste Pinterest URL"
          disabled={isLoading}
          className={`
            flex-1 bg-transparent border-none outline-none
            text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]
            ${compact ? 'px-3 py-3 text-sm' : 'px-4 py-4 md:py-5 text-[15px] md:text-base'}
            disabled:opacity-60
          `}
          id="pinterest-url-input"
          autoComplete="off"
          spellCheck={false}
        />

        {/* Submit button */}
        <div className={`flex-shrink-0 ${compact ? 'pr-2' : 'pr-2 md:pr-3'}`}>
          <button
            type="submit"
            disabled={isLoading || !url.trim()}
            className={`
              inline-flex items-center justify-center gap-2
              font-medium
              bg-[var(--color-accent)] text-white
              hover:bg-[var(--color-accent-hover)]
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-all duration-200
              ${compact
                ? 'px-4 py-2 text-sm rounded-[var(--radius-sm)]'
                : 'px-5 md:px-7 py-2.5 md:py-3 text-sm md:text-[15px] rounded-[var(--radius-md)] md:rounded-[var(--radius-lg)]'
              }
            `}
            id="fetch-video-button"
          >
            {isLoading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span className="hidden sm:inline">{STATE_LABELS[state] || 'Loading...'}</span>
              </>
            ) : (
              <span>Fetch video</span>
            )}
          </button>
        </div>
      </div>

      {/* Supporting text */}
      {!compact && (
        <p className="text-center text-xs md:text-sm text-[var(--color-text-tertiary)] mt-4 tracking-wide">
          Public Pins only · No account required
        </p>
      )}
    </form>
  );
}
