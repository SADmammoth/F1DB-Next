import { getMeetingByKey } from '@/app/api/getMeetingByKey';
import { getSessions } from '@/app/api/getSessions';
import { Card, Flex } from 'antd';
import MeetingDetails from './_components/MeetingDetails';
import SessionsList from './_components/SessionsList';
import { Suspense } from 'react';

export default async function Session({ params }: PageProps<'/events/[key]'>) {
  const { key } = await params;

  const meetingPromise = getMeetingByKey(key);

  const sessionsPromise = getSessions({
    meetingKey: key,
  });

  return (
    <Flex vertical gap={20}>
      <Suspense fallback={<Card loading />}>
        <MeetingDetails meetingPromise={meetingPromise} />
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
