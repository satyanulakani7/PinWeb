/**
 * Normalized media information returned by resolvers.
 * This is the internal interface — decoupled from any specific platform.
 */
export interface MediaInfo {
  type: 'video' | 'image' | 'unknown';
  title?: string;
  description?: string;
  thumbnailUrl?: string;
  mediaUrl?: string;
  duration?: number;
  width?: number;
  height?: number;
  mimeType?: string;
  fileSize?: number;
  format?: string;
}

/**
 * Abstract media resolver interface.
 * New platform resolvers implement this interface.
 */
export interface MediaResolver {
  /** Human-readable name for logging */
  name: string;

  /** Whether this resolver can handle the given URL */
  canResolve(url: string): boolean;

  /** Resolve media information from the URL */
  resolve(url: string): Promise<MediaInfo>;
}

/**
 * Application-specific error with an error code.
 */
export class AppError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly statusCode: number = 400,
    public readonly details?: unknown
  ) {
    super(message);
    this.name = 'AppError';
  }
}

/**
 * Stored download reference for temporary media.
 */
export interface DownloadEntry {
  id: string;
  mediaUrl: string;
  filename: string;
  mimeType: string;
  createdAt: number;
  expiresAt: number;
  fileSize?: number;
}
