import { cacheLife } from 'next/cache';
import { openF1Api } from './_api';
import { CachingService } from '@/lib/services/CachingService';

export async function getLaps(sessionKey: string) {
  'use cache';
  cacheLife('days');

  // Stale-if-error
  return await CachingService.cacheRequest(
    `laps_${sessionKey}_cache`,
    openF1Api.getLaps({ session_key: sessionKey })
  );
}
