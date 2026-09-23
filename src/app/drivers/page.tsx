import { Flex } from 'antd';
import DriversTable from './_components/DriversTable';
import { getDriversForLastSession } from '../../api/getDriversForLastSession';

export default async function Drivers() {
  const driversDataPromise = getDriversForLastSession();
  return (
    <Flex vertical gap='medium' align='stretch'>
      <DriversTable driversDataPromise={driversDataPromise} />
    </Flex>
  );
}
