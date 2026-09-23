import { Flex } from 'antd';
import { getTeamsForLastMeeting } from '../../api/getTeamsForLastMeeting';
import TeamsTable from './_components/TeamsTable';

export default async function Teams() {
  const teamsDataPromise = getTeamsForLastMeeting();

  return (
    <Flex vertical gap='medium' align='stretch'>
      <TeamsTable teamsDataPromise={teamsDataPromise} />
    </Flex>
  );
}
