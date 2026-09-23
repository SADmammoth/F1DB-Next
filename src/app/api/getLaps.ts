import { cacheLife } from 'next/cache';
import { api } from './_api';
import { CachingService } from '@/app/lib/services/CachingService';

export async function getLaps(sessionKey: string) {
  'use cache';
  cacheLife('days');

  // Stale-if-error
  return await CachingService.cacheRequest(
    `laps_${sessionKey}_cache`,
    api.getLaps({ session_key: sessionKey })
  );
}
