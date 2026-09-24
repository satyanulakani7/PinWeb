import { MediaResolver, MediaInfo, AppError } from '../types.js';
import { isPinterestDomain, extractPinId, isShortUrl, normalizePinterestUrl } from '../validators/pinterest-url.js';
import { logger } from '../logger.js';
import { config } from '../config.js';

/**
 * Pinterest resolver — fetches publicly accessible Pin data
 * and extracts video/media information.
 *
 * Uses Pinterest's public oEmbed endpoint and page metadata
 * to resolve media without requiring API keys.
 */
export class PinterestResolver implements MediaResolver {
  readonly name = 'PinterestResolver';

  canResolve(url: string): boolean {
    return isPinterestDomain(url);
  }

  async resolve(url: string): Promise<MediaInfo> {
    const startTime = Date.now();
    logger.info({ url }, 'Resolving Pinterest URL');

    try {
      // Handle short URLs by following redirects
      let resolvedUrl = url;
      if (isShortUrl(url)) {
        resolvedUrl = await this.resolveShortUrl(url);
        logger.debug({ originalUrl: url, resolvedUrl }, 'Resolved short URL');
      }

      const normalizedUrl = normalizePinterestUrl(resolvedUrl);
      const pinId = extractPinId(normalizedUrl);

      if (!pinId) {
        throw new AppError('INVALID_URL', 'Could not extract Pin ID from URL.', 400);
      }

      // Try multiple resolution strategies
      const mediaInfo = await this.resolvePin(pinId, normalizedUrl);

      const duration = Date.now() - startTime;
      logger.info({ pinId, type: mediaInfo.type, duration }, 'Resolved Pin successfully');

      return mediaInfo;
    } catch (error) {
      const duration = Date.now() - startTime;
      if (error instanceof AppError) {
        logger.warn({ url, code: error.code, duration }, error.message);
        throw error;
      }
      logger.error({ url, error, duration }, 'Failed to resolve Pinterest URL');
      throw new AppError('PIN_UNAVAILABLE', "We couldn't access this Pin right now. Please try again.", 502);
    }
  }

  /**
   * Resolve a short pin.it URL by following the redirect.
   */
  private async resolveShortUrl(url: string): Promise<string> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), config.DOWNLOAD_TIMEOUT_MS);

    try {
      const response = await fetch(url, {
        method: 'HEAD',
        redirect: 'follow',
        signal: controller.signal,
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; PinDown/1.0)',
        },
      });
      clearTimeout(timeout);

      const finalUrl = response.url;
      if (!isPinterestDomain(finalUrl)) {
        throw new AppError('UNSUPPORTED_DOMAIN', 'Redirected URL is not a Pinterest domain.', 400);
      }
      return finalUrl;
    } catch (error) {
      clearTimeout(timeout);
      if (error instanceof AppError) throw error;
      throw new AppError('NETWORK_ERROR', 'Failed to resolve short URL.', 502);
    }
  }

  /**
   * Resolve Pin media using Pinterest's public web page.
   * Extracts JSON-LD and meta tag data from the Pin page.
   */
  private async resolvePin(pinId: string, url: string): Promise<MediaInfo> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), config.DOWNLOAD_TIMEOUT_MS);

    try {
      const pageUrl = `https://www.pinterest.com/pin/${pinId}/`;
      const response = await fetch(pageUrl, {
        signal: controller.signal,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.5',
        },
      });
      clearTimeout(timeout);

      if (!response.ok) {
        if (response.status === 404) {
          throw new AppError('PIN_UNAVAILABLE', "This Pin doesn't exist or has been removed.", 404);
        }
        if (response.status === 403) {
          throw new AppError('PIN_PRIVATE', 'This content may be private or unavailable.', 403);
        }
        throw new AppError('PIN_UNAVAILABLE', "We couldn't access this Pin right now. Please try again.", 502);
      }

      const html = await response.text();
      return this.extractMediaFromHtml(html, pinId);
    } catch (error) {
      clearTimeout(timeout);
      if (error instanceof AppError) throw error;
      throw new AppError('NETWORK_ERROR', 'Network error while fetching Pin data.', 502);
    }
  }

  /**
   * Extract media information from Pinterest page HTML.
   * Looks for video data in embedded JSON and meta tags.
   */
  private extractMediaFromHtml(html: string, pinId: string): MediaInfo {
    // Try to find video data in the page's initial data script
    const videoInfo = this.extractVideoFromScriptData(html);
    if (videoInfo) {
      return videoInfo;
    }

    // Try meta tags as fallback
    const metaInfo = this.extractFromMetaTags(html, pinId);
    return metaInfo;
  }

  /**
   * Extract video information from Pinterest's embedded script data.
   * Pinterest embeds JSON data in script tags with Pin information.
   */
  private extractVideoFromScriptData(html: string): MediaInfo | null {
    try {
      // Look for the PWS initial data containing video info
      // Pinterest puts data in <script> tags with JSON containing video_list
      const patterns = [
        /"video_list"\s*:\s*(\{[^}]*(?:\{[^}]*\}[^}]*)*\})/,
        /"videos"\s*:\s*(\{[^}]*(?:\{[^}]*\}[^}]*)*\})/,
      ];

      for (const pattern of patterns) {
        const match = html.match(pattern);
        if (match) {
          try {
            const videoData = JSON.parse(match[1]);
            return this.parseVideoList(videoData, html);
          } catch {
            continue;
          }
        }
      }

      // Try finding video URL directly from the V_ format in JSON
      const videoUrlPatterns = [
        /\"url\"\s*:\s*\"(https?:\/\/v[^"]*\.mp4[^"]*)\"/,
        /\"video_url\"\s*:\s*\"(https?:\/\/[^"]*\.mp4[^"]*)\"/,
        /(https?:\/\/v\d*\.pinimg\.com\/videos\/[^"\\]+\.mp4)/,
      ];

      for (const pattern of videoUrlPatterns) {
        const match = html.match(pattern);
        if (match) {
          const videoUrl = match[1].replace(/\\u002F/g, '/').replace(/\\\//g, '/');
          const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
          const title = titleMatch
            ? titleMatch[1].replace(/\s*[-|·]\s*Pinterest\s*$/, '').trim()
            : undefined;

          // Try to find dimensions
          const widthMatch = html.match(/"width"\s*:\s*(\d+)/);
          const heightMatch = html.match(/"height"\s*:\s*(\d+)/);
          const durationMatch = html.match(/"duration"\s*:\s*([\d.]+)/);

          // Find thumbnail
          const thumbnailMatch = html.match(
            /(https?:\/\/i\.pinimg\.com\/[^"\\]+\.(jpg|png|webp))/
          );

          return {
            type: 'video',
            title,
            mediaUrl: videoUrl,
            thumbnailUrl: thumbnailMatch ? thumbnailMatch[1].replace(/\\u002F/g, '/') : undefined,
            width: widthMatch ? parseInt(widthMatch[1], 10) : undefined,
            height: heightMatch ? parseInt(heightMatch[1], 10) : undefined,
            duration: durationMatch ? Math.round(parseFloat(durationMatch[1])) : undefined,
            mimeType: 'video/mp4',
            format: 'mp4',
          };
        }
      }

      return null;
    } catch (error) {
      logger.debug({ error }, 'Failed to extract video from script data');
      return null;
    }
  }

  /**
   * Parse a Pinterest video_list object to find the best quality.
   */
  private parseVideoList(videoData: Record<string, unknown>, html: string): MediaInfo | null {
    try {
      // Pinterest video_list has keys like V_720P, V_EXP7, etc.
      const qualities = Object.entries(videoData) as [string, Record<string, unknown>][];

      // Sort by resolution (highest first)
      const sorted = qualities.sort((a, b) => {
        const aWidth = (a[1]?.width as number) || 0;
        const bWidth = (b[1]?.width as number) || 0;
        return bWidth - aWidth;
      });

      if (sorted.length === 0) return null;

      const best = sorted[0][1];
      const videoUrl = (best.url as string)?.replace(/\\u002F/g, '/').replace(/\\\//g, '/');

      if (!videoUrl) return null;

      const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
      const title = titleMatch
        ? titleMatch[1].replace(/\s*[-|·]\s*Pinterest\s*$/, '').trim()
        : undefined;

      const thumbnailMatch = html.match(
        /(https?:\/\/i\.pinimg\.com\/[^"\\]+\.(jpg|png|webp))/
      );

      return {
        type: 'video',
        title,
        mediaUrl: videoUrl,
        thumbnailUrl: thumbnailMatch ? thumbnailMatch[1].replace(/\\u002F/g, '/') : undefined,
        width: (best.width as number) || undefined,
        height: (best.height as number) || undefined,
        duration: (best.duration as number) ? Math.round(best.duration as number) : undefined,
        mimeType: 'video/mp4',
        format: 'mp4',
      };
    } catch {
      return null;
    }
  }

  /**
   * Fallback: Extract media info from meta tags.
   */
  private extractFromMetaTags(html: string, _pinId: string): MediaInfo {
    const getMetaContent = (property: string): string | undefined => {
      const pattern = new RegExp(
        `<meta[^>]*(?:property|name)=["']${property}["'][^>]*content=["']([^"']+)["']`,
        'i'
      );
      const match = html.match(pattern);
      return match ? match[1] : undefined;
    };

    const ogType = getMetaContent('og:type');
    const ogVideo = getMetaContent('og:video') || getMetaContent('og:video:url') || getMetaContent('og:video:secure_url');
    const ogImage = getMetaContent('og:image');
    const ogTitle = getMetaContent('og:title');
    const ogWidth = getMetaContent('og:video:width') || getMetaContent('og:image:width');
    const ogHeight = getMetaContent('og:video:height') || getMetaContent('og:image:height');

    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    const title = ogTitle || (titleMatch
      ? titleMatch[1].replace(/\s*[-|·]\s*Pinterest\s*$/, '').trim()
      : undefined);

    if (ogVideo || ogType === 'video.other') {
      return {
        type: 'video',
        title,
        mediaUrl: ogVideo,
        thumbnailUrl: ogImage,
        width: ogWidth ? parseInt(ogWidth, 10) : undefined,
        height: ogHeight ? parseInt(ogHeight, 10) : undefined,
        mimeType: 'video/mp4',
        format: 'mp4',
      };
    }

    if (ogImage) {
      return {
        type: 'image',
        title,
        thumbnailUrl: ogImage,
        mediaUrl: ogImage,
        width: ogWidth ? parseInt(ogWidth, 10) : undefined,
        height: ogHeight ? parseInt(ogHeight, 10) : undefined,
        mimeType: 'image/jpeg',
      };
    }

    throw new AppError(
      'NO_VIDEO',
      "This Pin doesn't appear to contain a downloadable video.",
      404
    );
  }
}
