import { cacheLife } from 'next/cache';
import { openF1Api } from './_api';
import { FilterSearchParam } from '../lib/types/events';
import { CachingService } from '@/lib/services/CachingService';

export async function getMeetings(filter?: FilterSearchParam) {
  'use cache';
  cacheLife('weeks');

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
  };

  // Stale-if-error
  return await CachingService.cacheRequest(
    `meetings_${filter}_cache`,
    openF1Api.getMeetings(input)
  );
}
