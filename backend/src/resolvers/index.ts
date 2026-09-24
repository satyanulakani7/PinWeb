import { MediaResolver, MediaInfo, AppError } from '../types.js';
import { PinterestResolver } from './pinterest-resolver.js';
import { logger } from '../logger.js';

/**
 * Resolver manager — routes URLs to the appropriate platform resolver.
 * Currently only supports Pinterest, but designed for extensibility.
 */
export class ResolverManager {
  private resolvers: MediaResolver[] = [];

  constructor() {
    this.registerResolver(new PinterestResolver());
  }

  registerResolver(resolver: MediaResolver): void {
    this.resolvers.push(resolver);
    logger.info({ resolver: resolver.name }, 'Registered media resolver');
  }

  async resolve(url: string): Promise<MediaInfo> {
    const resolver = this.resolvers.find((r) => r.canResolve(url));

    if (!resolver) {
      throw new AppError(
        'UNSUPPORTED_DOMAIN',
        "This URL doesn't appear to be from a supported platform.",
        400
      );
    }

    logger.debug({ resolver: resolver.name, url }, 'Using resolver');
    return resolver.resolve(url);
  }
}

/** Singleton instance */
export const resolverManager = new ResolverManager();
