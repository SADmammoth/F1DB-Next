import { Session } from '@/app/lib/services/F1ApiService';
import { api } from './_api';
import { CachingService } from '@/app/lib/services/CachingService';
import { cacheLife } from 'next/cache';

async function sessionRequest(key: string): Promise<Session | string> {
  const sessions = await api.getSessions({ session_key: key });

  if (!(sessions instanceof Array) || sessions.length === 0) {
    return 'Not found';
  }

  return sessions[0];
}

export async function getSessionByKey(sessionKey: string) {
  'use cache';
  cacheLife('weeks');

  // Stale-if-error
  return await CachingService.cacheRequest(
    `session_${sessionKey}_cache`,
    sessionRequest(sessionKey)
  );
}
