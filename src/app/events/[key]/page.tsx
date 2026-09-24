import { getMeetingByKey } from '@/api/getMeetingByKey';
import { getSessions } from '@/api/getSessions';
import { Card, Flex } from 'antd';
import MeetingDetails from './_components/MeetingDetails';
import SessionsList from './_components/SessionsList';
import { Suspense } from 'react';
import { getFastestQualifyingLapByMeetingKey } from '@/api/getFastestQualifyingLapByMeetingKey';
import { getFastestRaceLapByMeetingKey } from '@/api/getFastestRaceLapByMeetingKey';
export default async function Session({ params }: PageProps<'/events/[key]'>) {
  const { key } = await params;

  const meetingPromise = getMeetingByKey(key);
  const qualifyingFastestLapPromise = getFastestQualifyingLapByMeetingKey(key);
  const raceFastestLapPromise = getFastestRaceLapByMeetingKey(key);

  const sessionsPromise = getSessions({
    meetingKey: key,
  });

  return (
    <Flex vertical gap={20}>
      <Suspense fallback={<Card loading />}>
        <MeetingDetails
          meetingPromise={meetingPromise}
          qualifyingFastestLapPromise={qualifyingFastestLapPromise}
          raceFastestLapPromise={raceFastestLapPromise}
        />
      </Suspense>
      <Suspense fallback={<Card loading />}>
        <SessionsList sessionsPromise={sessionsPromise} />
      </Suspense>
    </Flex>
  );
}

export function formatDate(date: Date) {
  const formattedDate = date.toLocaleString('en-EN', {
    timeZone: 'Europe/Minsk',
    month: 'short',
    weekday: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h24',
  });
  return formattedDate;
}
