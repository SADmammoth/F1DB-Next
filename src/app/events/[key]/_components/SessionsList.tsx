import { formatDate } from '@/app/lib/dateHelpers';
import { ResponseType } from '@/app/lib/services/CachingService';
import { Session } from '@/app/lib/services/F1ApiService';
import { Alert, Collapse } from 'antd';
import React, { use } from 'react';
import RaceSessionDetails from './RaceSessionDetails/RaceSessionDetails';
import QualifyingSessionDetails from './QualifyingSessionDetails/QualifyingSessionDetails';

type Props = {
  sessionsPromise: Promise<ResponseType<Session[]>>;
};

const SessionsList = ({ sessionsPromise }: Props) => {
  const sessions = use(sessionsPromise);
  if (sessions.error && !sessions.cached) {
    return <Alert type='error' title='Failed to load' />;
  }
  return (
    <Collapse
      size='large'
      items={sessions.results.map(
        ({ date_start, session_type, session_key, session_name }) => {
          const isScheduled =
            new Date(date_start).valueOf() > new Date().valueOf();
          return {
            key: session_key,
            label: isScheduled
              ? `${formatDate(
                  new Date(date_start)
                )} - ${session_name} [Scheduled]`
              : `${formatDate(new Date(date_start))} - ${session_name}`,
            showArrow: !isScheduled,
            children: isScheduled ? (
              <></>
            ) : (
              <>
                {session_type === 'Qualifying' && (
                  <QualifyingSessionDetails
                    sessionKey={session_key.toString()}
                  />
                )}
                {(session_type === 'Race' || session_type === 'Practice') && (
                  <RaceSessionDetails sessionKey={session_key.toString()} />
                )}
              </>
            ),
          };
        }
      )}
    />
  );
};

export default SessionsList;
