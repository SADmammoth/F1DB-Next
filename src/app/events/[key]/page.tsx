import QualificationGapsGraph from '@/components/QualificationGapsGraph/QualificationGapsGraph';
import RacePositionGraph from '@/components/RacePositionGraph/RacePositionGraph';
import SessionResults from '@/components/SessionResults/SessionResults';
import { DataService } from '@/services/DataService';
import { Alert, Card, Collapse, Flex } from 'antd';

export default async function Session({ params }: PageProps<'/events/[key]'>) {
  const { key } = await params;

  const { results: meetings, cached: meetingsCached } =
    await DataService.meetings(false, key);
  const meetingData = meetings[0];

  const { results: sessions, cached: sessionsCached } =
    await DataService.sessions(key, false);

  return (
    <Flex vertical gap={20}>
      {sessionsCached || meetingsCached ? (
        <Alert title='Cached Data' type='warning' />
      ) : null}
      <Card title={meetingData.meeting_name}>
        <img
          src={meetingData.circuit_image}
          alt={meetingData.circuit_short_name}
          height={200}
        />
      </Card>
      <Collapse
        size='large'
        items={sessions.map(
          ({
            meeting_key,
            date_start,
            session_type,
            session_key,
            session_name,
          }) => {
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
                  <SessionResults
                    sessionKey={session_key.toString()}
                    meetingKey={meeting_key.toString()}
                  />
                  {session_type === 'Qualifying' && (
                    <QualificationGapsGraph
                      meeting={key}
                      session={session_key.toString()}
                    />
                  )}
                  {session_type === 'Race' && (
                    <RacePositionGraph
                      meeting={key}
                      session={session_key.toString()}
                    />
                  )}
                </>
              ),
            };
          }
        )}
      />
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
