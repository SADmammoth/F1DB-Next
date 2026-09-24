import { cacheLife } from 'next/cache';
import { CachingService } from '@/lib/services/CachingService';
import { openF1Api } from './_api';

export async function getDrivers(sessionKey: string) {
  'use cache';
  cacheLife('days');

  // Stale-if-error
  return await CachingService.cacheRequest(
    `drivers_${sessionKey}_cache`,
    openF1Api.getDrivers({ session_key: sessionKey })
  );
}
