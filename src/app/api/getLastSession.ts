import { cacheLife } from 'next/cache';
import { ResponseType } from '@/app/lib/services/CachingService';
import { Session } from '@/app/lib/services/F1ApiService';
import { getSessions } from './getSessions';
import { getLastMeeting } from './getLastMeeting';

export async function getLastSession(): Promise<ResponseType<Session>> {
  'use cache';
  cacheLife('days');

  const {
    results: lastMeetingResults,
    error: lastMeetingError,
    cached: lastMeetingCached,
  } = await getLastMeeting();

  if (
    (lastMeetingError && !lastMeetingCached) ||
    !lastMeetingResults.meeting_key
  ) {
    return {
      results: null,
      error: true,
      cached: false,
    };
  }

  const {
    results: sessionsResults,
    cached: sessionsCached,
    error: sessionsError,
  } = await getSessions({
    meetingKey: lastMeetingResults.meeting_key.toString(),
  });

  if (sessionsError && !sessionsCached) {
    return {
      results: null,
      error: true,
      cached: false,
    };
  }

  const sessionsResultsSorted = sessionsResults.toSorted(
    (a, b) =>
      new Date(b.date_start).valueOf() - new Date(a.date_start).valueOf()
  );

  const lastSession = sessionsResultsSorted[0];

  return {
    results: lastSession,
    error: lastMeetingError || sessionsError,
    cached: lastMeetingCached || sessionsCached,
  };
}
