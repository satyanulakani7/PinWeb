import { useState, useCallback, useRef, useEffect } from 'react';
import type { MediaInfo, ResolveResponse } from '@/lib/api';
import { resolvePin } from '@/lib/api';

export type AppState =
  | 'idle'
  | 'validating'
  | 'fetching'
  | 'resolving'
  | 'ready'
  | 'downloading'
  | 'success'
  | 'error';

interface UsePinResolverReturn {
  state: AppState;
  media: MediaInfo | null;
  downloadId: string | null;
  error: string | null;
  resolve: (url: string) => Promise<void>;
  reset: () => void;
  setDownloading: () => void;
  setSuccess: () => void;
}

/**
 * Custom hook for Pinterest URL resolution.
 * Manages the complete fetch → resolve → ready lifecycle.
 */
export function usePinResolver(): UsePinResolverReturn {
  const [state, setState] = useState<AppState>('idle');
  const [media, setMedia] = useState<MediaInfo | null>(null);
  const [downloadId, setDownloadId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setState('idle');
    setMedia(null);
    setDownloadId(null);
    setError(null);
  }, []);

  const resolve = useCallback(async (url: string) => {
    // Abort any in-progress request
    abortRef.current?.abort();
    abortRef.current = new AbortController();

    setError(null);
    setMedia(null);
    setDownloadId(null);

    // Quick client-side validation
    setState('validating');
    const trimmed = url.trim();
    if (!trimmed) {
      setError('Please enter a Pinterest URL.');
      setState('error');
      return;
    }

    try {
      new URL(trimmed);
    } catch {
      setError('Please enter a valid URL.');
      setState('error');
      return;
    }

    // Check for Pinterest domain
    try {
      const parsed = new URL(trimmed);
      const hostname = parsed.hostname.toLowerCase();
      if (!hostname.includes('pinterest') && !hostname.includes('pin.it')) {
        setError("This URL doesn't appear to be from Pinterest.");
        setState('error');
        return;
      }
    } catch {
      setError('Please enter a valid URL.');
      setState('error');
      return;
    }

    setState('fetching');

    // Simulate a brief transition for UX
    await new Promise((r) => setTimeout(r, 300));
    setState('resolving');

    try {
      const result: ResolveResponse = await resolvePin(trimmed);

      if (!result.success || !result.media) {
        setError(result.error?.message || "This Pin doesn't appear to contain a downloadable video.");
        setState('error');
        return;
      }

      setMedia(result.media);
      setDownloadId(result.downloadId || null);
      setState('ready');
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setError('A network error occurred. Please check your connection and try again.');
      setState('error');
    }
  }, []);

  const setDownloading = useCallback(() => setState('downloading'), []);
  const setSuccess = useCallback(() => setState('success'), []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  return { state, media, downloadId, error, resolve, reset, setDownloading, setSuccess };
}
