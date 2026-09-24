import { Request, Response } from 'express';
import { resolveRequestSchema } from '../validators/pinterest-url.js';
import { resolveMedia, streamDownload } from '../services/media-service.js';
import { AppError } from '../types.js';
import { logger } from '../logger.js';
import { Readable } from 'stream';

/**
 * POST /api/pinterest/resolve
 * Validates a Pinterest URL and resolves media information.
 */
export async function resolveController(req: Request, res: Response): Promise<void> {
  try {
    // Validate request body with Zod
    const parseResult = resolveRequestSchema.safeParse(req.body);
    if (!parseResult.success) {
      const firstError = parseResult.error.errors[0];
      res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_URL',
          message: firstError?.message || 'Please enter a valid Pinterest URL.',
        },
      });
      return;
    }

    const { url } = parseResult.data;
    const result = await resolveMedia(url);

    res.json({
      success: true,
      media: {
        type: result.media.type,
        title: result.media.title,
        thumbnailUrl: result.media.thumbnailUrl,
        duration: result.media.duration,
        width: result.media.width,
        height: result.media.height,
        format: result.media.format,
        mimeType: result.media.mimeType,
        fileSize: result.media.fileSize,
      },
      downloadId: result.downloadId,
    });
  } catch (error) {
    if (error instanceof AppError) {
      res.status(error.statusCode).json({
        success: false,
        error: {
          code: error.code,
          message: error.message,
        },
      });
      return;
    }

    logger.error({ error }, 'Unexpected error in resolve controller');
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    });
  }
}

/**
 * GET /api/download/:id
 * Streams the video file to the client.
 */
export async function downloadController(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;

    if (!id || typeof id !== 'string') {
      res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_URL',
          message: 'Invalid download ID.',
        },
      });
      return;
    }

    const download = await streamDownload(id);

    // Set appropriate headers for file download
    res.setHeader('Content-Type', download.mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${download.filename}"`);

    if (download.contentLength) {
      res.setHeader('Content-Length', download.contentLength);
    }

    // Pipe the stream to the response
    const nodeStream = Readable.fromWeb(download.stream as import('stream/web').ReadableStream);
    nodeStream.pipe(res);

    nodeStream.on('error', (err) => {
      logger.error({ error: err.message, downloadId: id }, 'Stream error during download');
      if (!res.headersSent) {
        res.status(502).json({
          success: false,
          error: {
            code: 'NETWORK_ERROR',
            message: 'Download interrupted. Please try again.',
          },
        });
      }
    });
  } catch (error) {
    if (error instanceof AppError) {
      res.status(error.statusCode).json({
        success: false,
        error: {
          code: error.code,
          message: error.message,
        },
      });
      return;
    }

    logger.error({ error }, 'Unexpected error in download controller');
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Something went wrong. Please try again.',
      },
    });
  }
}

/**
 * GET /api/health
 * Health check endpoint.
 */
export function healthController(_req: Request, res: Response): void {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
}
