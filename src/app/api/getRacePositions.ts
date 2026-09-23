import { cacheLife } from 'next/cache';
import { api } from './_api';
import { CachingService } from '@/app/lib/services/CachingService';

export async function getRacePositions(sessionKey: string) {
  'use cache';
  cacheLife('days');

  // Stale-if-error
  return await CachingService.cacheRequest(
    `positions_${sessionKey}_cache`,
    api.getPosition({ session_key: sessionKey })
  );
}
