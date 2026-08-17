import RacePositionGraph from '@/components/RacePositionGraph/RacePositionGraph';
import SessionResults from '@/components/SessionResults/SessionResults';
import { DataService } from '@/services/DataService';
import { Alert, Card, Collapse, Flex, Table } from 'antd';

export default async function Session({ params }: PageProps<'/events/[key]'>) {
  const { key } = await params;

  const { results: meetings, cached: meetingsCached } =
    await DataService.meetings(false, key);
  const meetingData = meetings[0];

  const { results: sessions, cached: sessionsCached } =
    await DataService.sessions(key, false);

  const raceSession = sessions.find(
    ({ session_name }) => session_name === 'Race'
  )?.session_key;

  const sprintSession = sessions.find(
    ({ session_name }) => session_name === 'Sprint'
  )?.session_key;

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
        items={sessions.map(({ meeting_key, session_key, session_name }) => ({
          key: session_key,
          label: session_name,
          children: (
            <>
              <SessionResults
                sessionKey={session_key.toString()}
                meetingKey={meeting_key.toString()}
              />
              {sprintSession && session_key === sprintSession && (
                <RacePositionGraph
                  meeting={key}
                  session={sprintSession.toString()}
                />
              )}
              {raceSession && session_key === raceSession && (
                <RacePositionGraph
                  meeting={key}
                  session={raceSession.toString()}
                />
              )}
            </>
          ),
        }))}
      />
    </Flex>
  );
}
