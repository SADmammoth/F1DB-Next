import { Flex, Tabs } from 'antd';
import QualifyingGapsGraphTab from './QualifyingGapsGraphTab';
import ResultsTab from './ResultsTab';

type Props = {
  sessionKey: string;
};

async function QualifyingSessionDetails({ sessionKey }: Props) {
  return (
    <Flex vertical>
      <Tabs
        items={[
          {
            key: 'results',
            label: 'Results',
            children: <ResultsTab sessionKey={sessionKey} />,
          },
          {
            key: 'racePositions',
            label: 'Qualifying Gaps Graph',
            children: <QualifyingGapsGraphTab sessionKey={sessionKey} />,
          },
        ]}
      />
    </Flex>
  );
}

export default QualifyingSessionDetails;
