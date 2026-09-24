import { cacheLife } from 'next/cache';
import { openF1Api } from './_api';
import { CachingService } from '@/lib/services/CachingService';

export async function getSessionsResults(sessionsKeys: string[]) {
  'use cache';
  cacheLife('weeks');

  // Stale-if-error
  return await CachingService.cacheRequest(
    `sessions_results_${sessionsKeys.join('_')}_cache`,
    openF1Api.getSessionResult({ session_key: sessionsKeys })
  );
}
