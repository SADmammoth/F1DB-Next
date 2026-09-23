import { Suspense } from 'react';
import { Card } from 'antd';
import RacePositionsGraph from './RacePositionsGraph';
import { getRacePositionsGraphData } from '@/app/api/getRacePositionsGraphData';

type Props = {
  sessionKey: string;
};

async function RacePositionsGraphTab({ sessionKey }: Props) {
  const racePositionsGraphDataPromise = getRacePositionsGraphData(sessionKey);

  return (
    <Suspense fallback={<Card loading />}>
      <RacePositionsGraph
        racePositionsGraphDataPromise={racePositionsGraphDataPromise}
      />
    </Suspense>
  );
}

export default RacePositionsGraphTab;
