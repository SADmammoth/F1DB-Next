import { cacheLife } from 'next/cache';
import { openF1Api } from './_api';
import { CachingService } from '@/lib/services/CachingService';

export async function getPits(sessionKey: string) {
  'use cache';
  cacheLife('days');

  // Stale-if-error
  return await CachingService.cacheRequest(
    `pits_${sessionKey}_cache`,
    openF1Api.getPit({ session_key: sessionKey })
  );
}
