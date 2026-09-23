import { Flex, Tabs } from 'antd';
import ResultsTab from './ResultsTab';
import RacePositionsGraphTab from './RacePositionsGraphTab';

type Props = {
  sessionKey: string;
};

async function RaceSessionDetails({ sessionKey }: Props) {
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
            label: 'Race Positions Graph',
            children: <RacePositionsGraphTab sessionKey={sessionKey} />,
          },
        ]}
      />
    </Flex>
  );
}

export default RaceSessionDetails;
