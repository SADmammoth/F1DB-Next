import { cacheLife } from 'next/cache';
import { api } from './_api';
import { CachingService } from '@/app/lib/services/CachingService';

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
    api.getRaceControl({ session_key: sessionKey, category: categories })
  );
}
