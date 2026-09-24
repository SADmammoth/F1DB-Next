import { StorageService } from './StorageService';

export type ResponseType<T extends object> =
  | { cached: boolean; results: T; error: false }
  | { cached: false; results: T | string | null; error: true }
  | { cached: true; results: T; error: boolean };

export class CachingService {
  static cachingSettings: 'fallbackOnly' | 'always' | 'off' =
    (process.env.CACHING_SETTINGS as 'fallbackOnly' | 'always' | 'off') ??
    'fallbackOnly';

  private static async _fallbackCacheRequest<T extends object>(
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
            const results = (await StorageService.get<T>(key)) ?? null;
            if (!results) {
              throw new Error('Request failed');
            }
            return {
              cached: true,
              error: true,
              results,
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
      const results = (await StorageService.get<T>(key)) ?? null;
      if (!results) {
        return {
          results: null,
          cached: false,
          error: true,
        };
      }
      return {
        cached: true,
        error: true,
        results,
      };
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
        results: null,
        cached: false,
        error: true,
      };
    } catch {
      return {
        results: null,
        cached: false,
        error: true,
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
    return request
      .then((results) => {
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
      })
      .catch((e) => {
        console.log(e);
        return {
          results: null,
          cached: false,
          error: true,
        };
      }) as Promise<ResponseType<T>>;
  }
}
