/**
 * Shared type definitions for PinDown
 * Used by both frontend and backend
 */

/** Supported media types */
export type MediaType = 'video' | 'image' | 'unknown';

/** Normalized media information returned by resolvers */
export interface MediaInfo {
  type: MediaType;
  title?: string;
  thumbnailUrl?: string;
  mediaUrl?: string;
  duration?: number;
  width?: number;
  height?: number;
  mimeType?: string;
  fileSize?: number;
  format?: string;
  qualities?: MediaQuality[];
}

/** Available media quality option */
export interface MediaQuality {
  label: string;
  width: number;
  height: number;
  url: string;
}

/** API resolve request */
export interface ResolveRequest {
  url: string;
}

/** API resolve response — success */
export interface ResolveSuccessResponse {
  success: true;
  media: MediaInfo;
  downloadId?: string;
}

/** API resolve response — error */
export interface ResolveErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

/** API resolve response union */
export type ResolveResponse = ResolveSuccessResponse | ResolveErrorResponse;

/** API health response */
export interface HealthResponse {
  status: 'ok' | 'error';
  timestamp: string;
  uptime: number;
}

/** Application states for the UI */
export type AppState =
  | 'idle'
  | 'validating'
  | 'fetching'
  | 'resolving'
  | 'preparing'
  | 'ready'
  | 'downloading'
  | 'success'
  | 'error';

/** Error codes used across the application */
export enum ErrorCode {
  INVALID_URL = 'INVALID_URL',
  UNSUPPORTED_DOMAIN = 'UNSUPPORTED_DOMAIN',
  NO_VIDEO = 'NO_VIDEO',
  PIN_UNAVAILABLE = 'PIN_UNAVAILABLE',
  PIN_PRIVATE = 'PIN_PRIVATE',
  RATE_LIMITED = 'RATE_LIMITED',
  FILE_TOO_LARGE = 'FILE_TOO_LARGE',
  DOWNLOAD_EXPIRED = 'DOWNLOAD_EXPIRED',
  NETWORK_ERROR = 'NETWORK_ERROR',
  INTERNAL_ERROR = 'INTERNAL_ERROR',
}

/** Human-readable error messages */
export const ERROR_MESSAGES: Record<ErrorCode, string> = {
  [ErrorCode.INVALID_URL]: 'Please enter a valid Pinterest URL.',
  [ErrorCode.UNSUPPORTED_DOMAIN]: 'This URL doesn\'t appear to be from Pinterest.',
  [ErrorCode.NO_VIDEO]: 'This Pin doesn\'t appear to contain a downloadable video.',
  [ErrorCode.PIN_UNAVAILABLE]: 'We couldn\'t access this Pin right now. Please try again.',
  [ErrorCode.PIN_PRIVATE]: 'This content may be private or unavailable.',
  [ErrorCode.RATE_LIMITED]: 'Too many requests. Please wait a moment and try again.',
  [ErrorCode.FILE_TOO_LARGE]: 'This file exceeds the maximum allowed size.',
  [ErrorCode.DOWNLOAD_EXPIRED]: 'This download link has expired. Please fetch the video again.',
  [ErrorCode.NETWORK_ERROR]: 'A network error occurred. Please check your connection and try again.',
  [ErrorCode.INTERNAL_ERROR]: 'Something went wrong. Please try again.',
};
