import { Suspense } from 'react';
import { Table } from 'antd';
import DataTable from '@/app/_components/DataTable';
import { getSessionResultsData } from '@/app/api/getSessionResultsData';

type Props = {
  sessionKey: string;
};

async function ResultsTab({ sessionKey }: Props) {
  const sessionResultsDataPromise = getSessionResultsData(sessionKey);

  return (
    <Suspense fallback={<Table loading />}>
      <DataTable
        dataPromise={sessionResultsDataPromise}
        rowKey='driver_number'
        columns={[
          {
            dataIndex: 'position',
            title: 'P',
            key: 'position',
            width: 5,
            fixed: true,
          },
          {
            dataIndex: 'driverName',
            title: 'Driver',
            key: 'driver',
          },
          {
            dataIndex: 'gapToLeaderFormatted',
            title: 'Gap to Leader',
            key: 'gapToLeaderFormatted',
          },
        ]}
        pagination={false}
        scroll={{ x: true }}
      />
    </Suspense>
  );
}

export default ResultsTab;
