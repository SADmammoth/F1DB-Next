import { cacheLife } from 'next/cache';
import { api } from './_api';
import { FilterSearchParam } from '../lib/types/events';
import { CachingService } from '@/app/lib/services/CachingService';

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
  }
  const input = {
    year: '2026',
    ...dateFilter,
  };

  // Stale-if-error
  return await CachingService.cacheRequest(
    `meetings_${filter}_cache`,
    api.getMeetings(input)
  );
}
