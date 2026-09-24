const getApiBase = (): string => {
  const envUrl = import.meta.env.VITE_API_URL;
  if (!envUrl) return '/api';
  const clean = envUrl.replace(/\/+$/, '');
  return clean.endsWith('/api') ? clean : `${clean}/api`;
};

const API_BASE = getApiBase();

export interface MediaInfo {
  type: 'video' | 'image' | 'unknown';
  title?: string;
  thumbnailUrl?: string;
  duration?: number;
  width?: number;
  height?: number;
  format?: string;
  mimeType?: string;
  fileSize?: number;
}

export interface ResolveResponse {
  success: boolean;
  media?: MediaInfo;
  downloadId?: string;
  error?: {
    code: string;
    message: string;
  };
}

/**
 * Resolve a Pinterest URL to media information.
 */
export async function resolvePin(url: string): Promise<ResolveResponse> {
  const response = await fetch(`${API_BASE}/pinterest/resolve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  });

  const data = await response.json();
  return data as ResolveResponse;
}

/**
 * Get the download URL for a resolved media.
 */
export function getDownloadUrl(downloadId: string): string {
  return `${API_BASE}/download/${downloadId}`;
}

/**
 * Health check.
 */
export async function checkHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE}/health`);
    const data = await response.json();
    return data.status === 'ok';
  } catch {
    return false;
  }
}
