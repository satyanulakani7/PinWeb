import { resolverManager } from '../resolvers/index.js';
import { downloadStore } from './download-store.js';
import { AppError, MediaInfo } from '../types.js';
import { config } from '../config.js';
import { logger } from '../logger.js';

/**
 * Media service — orchestrates resolution and download preparation.
 * Keeps controllers thin by encapsulating business logic here.
 */

/**
 * Resolve a Pinterest URL to media information.
 */
export async function resolveMedia(url: string): Promise<{
  media: MediaInfo;
  downloadId?: string;
}> {
  const media = await resolverManager.resolve(url);

  if (media.type !== 'video' || !media.mediaUrl) {
    throw new AppError(
      'NO_VIDEO',
      "This Pin doesn't appear to contain a downloadable video.",
      404
    );
  }

  // Validate the media URL points to a safe domain (pinimg.com)
  validateMediaUrl(media.mediaUrl);

  // Create a temporary download reference
  const filename = generateFilename(media);
  const entry = downloadStore.create(
    media.mediaUrl,
    filename,
    media.mimeType || 'video/mp4',
    media.fileSize
  );

  return {
    media,
    downloadId: entry.id,
  };
}

/**
 * Stream a download to the client by proxying from Pinterest's CDN.
 */
export async function streamDownload(downloadId: string): Promise<{
  stream: ReadableStream;
  filename: string;
  mimeType: string;
  contentLength?: number;
}> {
  const entry = downloadStore.get(downloadId);
  if (!entry) {
    throw new AppError(
      'DOWNLOAD_EXPIRED',
      'This download link has expired. Please fetch the video again.',
      410
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), config.DOWNLOAD_TIMEOUT_MS);

  try {
    const response = await fetch(entry.mediaUrl, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    });
    clearTimeout(timeout);

    if (!response.ok) {
      throw new AppError('PIN_UNAVAILABLE', "We couldn't download this video right now.", 502);
    }

    // Verify content type
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('video') && !contentType.includes('octet-stream')) {
      logger.warn({ contentType, downloadId }, 'Unexpected content type for download');
    }

    const contentLength = response.headers.get('content-length');

    // Check file size limit
    if (contentLength) {
      const sizeBytes = parseInt(contentLength, 10);
      const maxBytes = config.MAX_FILE_SIZE_MB * 1024 * 1024;
      if (sizeBytes > maxBytes) {
        throw new AppError('FILE_TOO_LARGE', 'This file exceeds the maximum allowed size.', 413);
      }
    }

    if (!response.body) {
      throw new AppError('PIN_UNAVAILABLE', "We couldn't download this video right now.", 502);
    }

    return {
      stream: response.body,
      filename: entry.filename,
      mimeType: entry.mimeType,
      contentLength: contentLength ? parseInt(contentLength, 10) : undefined,
    };
  } catch (error) {
    clearTimeout(timeout);
    if (error instanceof AppError) throw error;
    throw new AppError('NETWORK_ERROR', 'A network error occurred during download.', 502);
  }
}

/**
 * Validate that a media URL points to a known Pinterest CDN domain.
 */
function validateMediaUrl(url: string): void {
  try {
    const parsed = new URL(url);
    const allowedHosts = [
      'v.pinimg.com',
      'i.pinimg.com',
      's.pinimg.com',
    ];
    // Also allow subdomains like v1.pinimg.com
    const isAllowed = allowedHosts.some(
      (host) => parsed.hostname === host || parsed.hostname.endsWith('.pinimg.com')
    );
    if (!isAllowed) {
      logger.warn({ url, hostname: parsed.hostname }, 'Media URL from unexpected domain');
      throw new AppError('PIN_UNAVAILABLE', "We couldn't process this media.", 400);
    }
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError('INVALID_URL', 'Invalid media URL.', 400);
  }
}

/**
 * Generate a safe download filename from media info.
 */
function generateFilename(media: MediaInfo): string {
  const title = media.title
    ? media.title
        .substring(0, 60)
        .replace(/[^a-zA-Z0-9\s-]/g, '')
        .replace(/\s+/g, '_')
        .toLowerCase()
    : 'pinterest_video';

  const ext = media.format || 'mp4';
  return `${title}.${ext}`;
}
