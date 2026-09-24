import { cacheLife } from 'next/cache';
import { openF1Api } from './_api';
import { CachingService } from '@/lib/services/CachingService';

export async function getRacePositions(sessionKey: string) {
  'use cache';
  cacheLife('days');

  // Stale-if-error
  return await CachingService.cacheRequest(
    `positions_${sessionKey}_cache`,
    openF1Api.getPosition({ session_key: sessionKey })
  );
}
