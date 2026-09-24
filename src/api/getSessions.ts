import { cacheLife } from 'next/cache';
import { FilterSearchParam } from '../lib/types/events';
import { CachingService } from '@/lib/services/CachingService';
import { openF1Api } from './_api';

export async function getSessions({
  filter,
  meetingKey,
}: {
  filter?: FilterSearchParam;
  meetingKey?: string;
}) {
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
