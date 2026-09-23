'use client';

import { Flex, Table, Typography } from 'antd';
import { Suspense } from 'react';
import DataTable from '@/app/_components/DataTable';
import { ResponseType } from '@/app/lib/services/CachingService';
import Image from 'next/image';
import { Driver } from '@/app/lib/services/F1ApiService';

type Props = {
  driversDataPromise: Promise<ResponseType<Driver[]>>;
};

export default function DriversTable({ driversDataPromise }: Props) {
  return (
    <Flex vertical gap={10}>
      <Suspense fallback={<Table loading />}>
        <DataTable
          rowKey='name_acronym'
          dataPromise={driversDataPromise}
          columns={[
            {
              dataIndex: 'headshot_url',
              title: 'Photo',
              key: 'photo',
              render: (photo: string, { full_name }: Driver) => (
                <Image
                  src={
                    photo ??
                    'https://media.formula1.com/d_driver_fallback_image.png/'
                  }
                  width={100}
                  height={100}
                  alt={full_name}
                  style={{ width: 100, height: 'auto' }}
                />
              ),
              fixed: 'start',
              width: 100,
            },
            {
              dataIndex: 'full_name',
              title: 'Name',
              key: 'name',
            },
            {
              dataIndex: 'country_code',
              title: 'Country',
              key: 'country',
            },
            {
              dataIndex: 'driver_number',
              title: 'Number',
              key: 'number',
            },
            {
              dataIndex: 'team_name',
              title: 'Team',
              key: 'team',
              render: (team_name: string, { team_colour }: Driver) => (
                <Typography.Text style={{ color: `#${team_colour}` }}>
                  {team_name}
                </Typography.Text>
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
