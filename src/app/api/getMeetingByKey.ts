import { Meeting } from '@/app/lib/services/F1ApiService';
import { api } from './_api';
import { CachingService } from '@/app/lib/services/CachingService';
import { cacheLife } from 'next/cache';

async function meetingRequest(key: string): Promise<Meeting | string> {
  const meetings = await api.getMeetings({ meeting_key: key });

  if (!(meetings instanceof Array) || meetings.length === 0) {
    return 'Not found';
  }

  return meetings[0];
}

export async function getMeetingByKey(meetingKey: string) {
  'use cache';
  cacheLife('weeks');

  // Stale-if-error
  return await CachingService.cacheRequest(
    `meeting_${meetingKey}_cache`,
    meetingRequest(meetingKey)
  );
}
