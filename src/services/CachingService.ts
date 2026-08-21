import { StorageService } from './StorageService';

type ResponseType<T extends object> =
  | { cached: boolean; results: T; error: false }
  | { cached: boolean; results: T | string | null; error: true };

export class CachingService {
  static cachingSettings: 'fallbackOnly' | 'always' | 'off' =
    process.env.NODE_ENV === 'development' ? 'always' : 'fallbackOnly';

  private static _fallbackCacheRequest<T extends object>(
    key: string,
    request: Promise<T | string>
  ): Promise<ResponseType<T>> {
    try {
      return request
        .catch((error) => {
          console.error(error);
          return null;
        })
        .then(async (results) => {
          if (!results || typeof results === 'string') {
            return {
              cached: true,
              error: true,
              results: (await StorageService.get<T>(key)) ?? null,
            };
          }

          await StorageService.set(key, results);
          return {
            cached: false,
            error: false,
            results,
          };
        });
    } catch (e) {
      return new Promise((resolve) =>
        resolve({
          cached: false,
          error: true,
          results: null,
        })
      );
    }
  }

  private static async _alwaysCacheRequest<T extends object>(
    key: string,
    request: Promise<T | string>
  ): Promise<ResponseType<T>> {
    const cache = await StorageService.get<T>(key);

    if (cache) {
      return {
        cached: true,
        error: false,
        results: cache,
      };
    }
    try {
      const results = await request.catch((error) => {
        console.error(error);
        return null;
      });
      if (results && typeof results !== 'string') {
        await StorageService.set(key, results);
        return {
          cached: false,
          error: false,
          results,
        };
      }

      return {
        cached: false,
        error: true,
        results,
      };
    } catch {
      return {
        cached: false,
        error: true,
        results: null,
      };
    }
  }

  static async cacheRequest<T extends object>(
    key: string,
    request: Promise<T | string>
  ): Promise<ResponseType<T>> {
    switch (this.cachingSettings) {
      case 'always':
        return this._alwaysCacheRequest(key, request);
      case 'fallbackOnly':
        return this._fallbackCacheRequest(key, request);
      default:
      case 'off':
    }
    return request.then((results) => {
      if (!results || typeof results === 'string') {
        return {
          cached: false,
          error: true,
          results,
        };
      }
      return {
        cached: false,
        error: false,
        results,
      };
    });
  }
}
