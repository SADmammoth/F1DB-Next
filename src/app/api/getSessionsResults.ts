import { cacheLife } from 'next/cache';
import { api } from './_api';
import { CachingService } from '@/app/lib/services/CachingService';

export async function getSessionsResults(sessionsKeys: string[]) {
  'use cache';
  cacheLife('weeks');

  // Stale-if-error
  return await CachingService.cacheRequest(
    `sessions_results_${sessionsKeys.join('_')}_cache`,
    api.getSessionResult({ session_key: sessionsKeys })
  );
}
