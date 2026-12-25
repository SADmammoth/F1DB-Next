import { cacheLife } from 'next/cache';
import { FilterSearchParam } from '../lib/types/events';
import { CachingService, ResponseType } from '@/lib/services/CachingService';
import { openF1Api } from './_api';
import { Session } from '@/lib/services/OpenF1ApiService';

export async function getSessions({
  filter,
  meetingKey,
}: {
  filter?: FilterSearchParam;
  meetingKey?: string;
}): Promise<ResponseType<Session[]>> {
  'use cache';
  cacheLife('days');

  let dateFilter = {};

  switch (filter) {
    case 'SCHEDULED':
      dateFilter = { ['date_end>']: new Date().toISOString() };
      break;
    case 'PAST':
      dateFilter = { ['date_end<']: new Date().toISOString() };
      break;
    case 'PAST_AND_STARTED':
      dateFilter = { ['date_start<']: new Date().toISOString() };
      break;
  }
  const input = {
    year: '2026',
    ...dateFilter,
    ...(meetingKey && { meeting_key: meetingKey }),
  };

  // Stale-if-error
  return await CachingService.cacheRequest(
    `meetings_${filter}_${meetingKey}_cache`,
    openF1Api.getSessions(input)
  );
}
