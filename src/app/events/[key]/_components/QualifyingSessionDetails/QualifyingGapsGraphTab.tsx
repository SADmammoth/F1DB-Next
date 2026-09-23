import { Suspense } from 'react';
import { Card } from 'antd';
import QualifyingGapsGraph from './QualifyingGapsGraph';
import { getCarData } from '@/app/api/getCarData';
import { getQualifyingGaps } from '@/app/api/getQualifyingGaps';

type Props = {
  sessionKey: string;
};

async function QualifyingGapsGraphTab({ sessionKey }: Props) {
  const qualifyingGapsPromise = getQualifyingGaps(sessionKey);
  const carDataPromise = getCarData();

  return (
    <Suspense fallback={<Card loading />}>
      <QualifyingGapsGraph
        qualifyingGapsPromise={qualifyingGapsPromise}
        carDataPromise={carDataPromise}
      />
    </Suspense>
  );
}

export default QualifyingGapsGraphTab;
