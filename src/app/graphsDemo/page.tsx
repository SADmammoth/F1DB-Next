import { Card, Flex } from 'antd';
import { Suspense } from 'react';
import GraphsSelector from './_components/GraphsSelector';
import { getQualifyingGaps } from '@/api/getQualifyingGaps';
import { getCarData } from '@/api/getCarData';
import QualifyingGapsGraph from '../events/[key]/_components/QualifyingSessionDetails/QualifyingGapsGraph';
import RacePositionsGraph from '../events/[key]/_components/RaceSessionDetails/RacePositionsGraph';
import { getRacePositionsGraphData } from '@/api/getRacePositionsGraphData';
import { getMeetingData } from '@/api/getMeetingData';
import { getSessions } from '@/api/getSessions';
import { ResponseType } from '@/lib/services/CachingService';
import { Options } from '@/components/ClientDataSelector';
import SessionCard from './_components/SessionCard';
import { getSessionByKey } from '@/api/getSessionByKey';
import { getMeetingByKey } from '@/api/getMeetingByKey';

function getQualifyingGapsDataPromises(sessionKey: string) {
  const qualifyingGapsPromise = getQualifyingGaps(sessionKey);
  const carDataPromise = getCarData();

  return {
    qualifyingGapsPromise,
    carDataPromise,
  };
}

function getRacePositionsGraphDataPromises(sessionKey: string) {
  const racePositionsGraphDataPromise = getRacePositionsGraphData(sessionKey);

  return {
    racePositionsGraphDataPromise,
  };
}

async function fetchMeetings() {
  return await getMeetingData('PAST_AND_STARTED', 'DESC').then((res) => ({
    ...res,
    results: res.results.map(({ meeting_name, meeting_key }) => ({
      label: meeting_name,
      value: meeting_key,
    })),
  }));
}

async function fetchSessions(meetingKey?: string) {
  if (!meetingKey) {
    return { qualifyingSession: null, raceSession: null };
  }
  const sessions = await getSessions({ meetingKey });
  if (sessions.error || !(sessions.results instanceof Array)) {
    return { qualifyingSession: null, raceSession: null };
  }
  return {
    qualifyingSession: sessions.results
      .find(({ session_name }) => session_name === 'Qualifying')
      ?.session_key.toString(),
    raceSession: sessions.results
      .find(({ session_name }) => session_name === 'Race')
      ?.session_key.toString(),
  };
}

type Props = {
  searchParams: Promise<{ meetingKey: string; sessionKey: string }>;
};

const GraphsDemo = async ({ searchParams }: Props) => {
  const { meetingKey } = await searchParams;
  const sessions = await fetchSessions(meetingKey);
  const meetingPromise = getMeetingByKey(meetingKey);
  const qualifyingSessionPromise = sessions.qualifyingSession
    ? getSessionByKey(sessions.qualifyingSession)
    : new Promise<null>((resolve) => resolve(null));
  const raceSessionPromise = sessions.raceSession
    ? getSessionByKey(sessions.raceSession)
    : new Promise<null>((resolve) => resolve(null));

  return (
    <Flex vertical gap={10}>
      <GraphsSelector meetingsPromise={fetchMeetings()} />
      {sessions && (
        <>
          {sessions.qualifyingSession && (
            <Suspense fallback={<Card loading />}>
              <SessionCard
                subtitle={'Q3 Best Lap Gap Approximation'}
                meetingPromise={meetingPromise}
                sessionPromise={qualifyingSessionPromise}>
                <QualifyingGapsGraph
                  driversNames='full'
                  {...getQualifyingGapsDataPromises(sessions.qualifyingSession)}
                />
              </SessionCard>
            </Suspense>
          )}
          {sessions.raceSession && (
            <Suspense fallback={<Card loading />}>
              <SessionCard
                subtitle={'Car Positions by Leader Lap'}
                meetingPromise={meetingPromise}
                sessionPromise={raceSessionPromise}>
                <RacePositionsGraph
                  driversNames='full'
                  {...getRacePositionsGraphDataPromises(sessions.raceSession)}
                />
              </SessionCard>
            </Suspense>
          )}
        </>
      )}
    </Flex>
  );
};

export default GraphsDemo;
