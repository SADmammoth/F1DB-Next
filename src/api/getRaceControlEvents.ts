import { cacheLife } from 'next/cache';
import { openF1Api } from './_api';
import { CachingService } from '@/lib/services/CachingService';

export async function getRaceControlEvents({
  sessionKey,
  categories,
}: {
  sessionKey: string;
  categories: string[];
}) {
  'use cache';
  cacheLife('days');

  // Stale-if-error
  return await CachingService.cacheRequest(
    `race_control_${sessionKey}_${categories.join('_')}_cache`,
    openF1Api.getRaceControl({ session_key: sessionKey, category: categories })
  );
}
