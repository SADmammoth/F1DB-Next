'use client';

import { Flex, Table } from 'antd';
import { Suspense } from 'react';
import DataTable from '@/app/_components/DataTable';
import { ResponseType } from '@/app/lib/services/CachingService';
import { Team } from '@/app/lib/types/teams';
import Image from 'next/image';

type Props = {
  teamsDataPromise: Promise<ResponseType<Team[]>>;
};

export default function TeamsTable({ teamsDataPromise }: Props) {
  return (
    <Flex vertical gap={10}>
      <Suspense fallback={<Table loading />}>
        <DataTable
          rowKey='name'
          dataPromise={teamsDataPromise}
          columns={[
            {
              dataIndex: 'position_current',
              title: 'P',
              key: 'position',
              width: 5,
              fixed: true,
            },
            {
              dataIndex: 'points_current',
              title: 'Points',
              key: 'points',
              width: 5,
              fixed: true,
            },
            {
              dataIndex: 'team_name',
              title: 'Name',
              key: 'name',
            },
            {
              dataIndex: 'carImage',
              title: 'Car',
              key: 'car',
              render: (photo: string, { team_name }: Team) => (
                <Image
                  src={photo}
                  width={1399}
                  height={307}
                  alt={team_name}
                  style={{ width: 200, height: 'auto' }}
                />
              ),
            },
          ]}
          scroll={{ x: true, y: 480 }}
          pagination={{ placement: ['bottomCenter'], pageSize: 5 }}
        />
      </Suspense>
    </Flex>
  );
}
