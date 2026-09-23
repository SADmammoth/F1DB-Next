import { cacheLife } from 'next/cache';
import { CachingService } from '@/app/lib/services/CachingService';
import { api } from './_api';

export async function getDrivers(sessionKey: string) {
  'use cache';
  cacheLife('days');

  // Stale-if-error
  return await CachingService.cacheRequest(
    `drivers_${sessionKey}_cache`,
    api.getDrivers({ session_key: sessionKey })
  );
}
