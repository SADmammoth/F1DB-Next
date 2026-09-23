import { cacheLife } from 'next/cache';
import { api } from './_api';
import { CachingService } from '@/app/lib/services/CachingService';

export async function getPits(sessionKey: string) {
  'use cache';
  cacheLife('days');

  // Stale-if-error
  return await CachingService.cacheRequest(
    `pits_${sessionKey}_cache`,
    api.getPit({ session_key: sessionKey })
  );
}
