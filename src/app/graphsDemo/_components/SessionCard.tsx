'use client';

import { Card } from 'antd';
import { PropsWithChildren, use } from 'react';
import { ResponseType } from '@/lib/services/CachingService';
import { Meeting, Session } from '@/lib/services/OpenF1ApiService';

type Props = {
  meetingPromise: Promise<ResponseType<Meeting> | null>;
  sessionPromise: Promise<ResponseType<Session> | null>;
  subtitle?: string;
} & PropsWithChildren;

const SessionCard = ({
  meetingPromise,
  sessionPromise,
  children,
  subtitle,
}: Props) => {
  const meeting = use(meetingPromise);
  const session = use(sessionPromise);

  if (meeting?.error || session?.error) {
    return <Card>{children}</Card>;
  }

  return (
    <Card
      title={`${meeting?.results.meeting_name} - ${
        session?.results.session_name
      } ${subtitle ? `(${subtitle})` : ''}`}>
      {children}
    </Card>
  );
};

export default SessionCard;
