import { v4 as uuidv4 } from 'uuid';
import { DownloadEntry } from '../types.js';
import { config } from '../config.js';
import { logger } from '../logger.js';

/**
 * In-memory download store for temporary media references.
 * Entries automatically expire after MEDIA_EXPIRATION_MINUTES.
 *
 * For MVP — single-server deployment only.
 * Replace with Redis or R2 for horizontal scaling.
 */
class DownloadStore {
  private entries = new Map<string, DownloadEntry>();
  private cleanupInterval: NodeJS.Timeout;

  constructor() {
    // Run cleanup every 5 minutes
    this.cleanupInterval = setInterval(() => this.cleanup(), 5 * 60 * 1000);
  }

  /**
   * Create a new temporary download entry.
   */
  create(mediaUrl: string, filename: string, mimeType: string, fileSize?: number): DownloadEntry {
    const id = uuidv4();
    const now = Date.now();
    const entry: DownloadEntry = {
      id,
      mediaUrl,
      filename: this.sanitizeFilename(filename),
      mimeType,
      createdAt: now,
      expiresAt: now + config.MEDIA_EXPIRATION_MINUTES * 60 * 1000,
      fileSize,
    };

    this.entries.set(id, entry);
    logger.debug({ id, filename: entry.filename, expiresIn: config.MEDIA_EXPIRATION_MINUTES }, 'Created download entry');
    return entry;
  }

  /**
   * Retrieve a download entry by ID.
   * Returns null if expired or not found.
   */
  get(id: string): DownloadEntry | null {
    const entry = this.entries.get(id);
    if (!entry) return null;

    if (Date.now() > entry.expiresAt) {
      this.entries.delete(id);
      logger.debug({ id }, 'Download entry expired');
      return null;
    }

    return entry;
  }

  /**
   * Remove expired entries.
   */
  private cleanup(): void {
    const now = Date.now();
    let removed = 0;
    for (const [id, entry] of this.entries) {
      if (now > entry.expiresAt) {
        this.entries.delete(id);
        removed++;
      }
    }
    if (removed > 0) {
      logger.info({ removed, remaining: this.entries.size }, 'Cleaned up expired download entries');
    }
  }

  /**
   * Sanitize filename to prevent path traversal and special characters.
   */
  private sanitizeFilename(filename: string): string {
    return filename
      .replace(/[^a-zA-Z0-9._-]/g, '_')
      .replace(/\.{2,}/g, '.')
      .replace(/^\.+|\.+$/g, '')
      .substring(0, 200) || 'download';
  }

  /**
   * Get current store size (for monitoring).
   */
  get size(): number {
    return this.entries.size;
  }

  /**
   * Destroy the store and clear the cleanup interval.
   */
  destroy(): void {
    clearInterval(this.cleanupInterval);
    this.entries.clear();
  }
}

export const downloadStore = new DownloadStore();
