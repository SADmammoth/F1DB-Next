'use client';

import { ResponseType } from '@/app/lib/services/CachingService';
import { Alert, Empty, Flex, Table, TableProps } from 'antd';
import React, { use } from 'react';

type Props<T> = {
  dataPromise: Promise<ResponseType<T[]>>;
} & TableProps<T>;

function DataTable<T>({ dataPromise, ...props }: Props<T>) {
  const data = use(dataPromise);
  return (
    <Flex vertical>
      {data.cached && <Alert title='Cached Data' type='warning' />}
      {!data.cached && data.error ? (
        <Table
          locale={{
            emptyText: <Empty description='Failed to load data' />,
          }}
        />
      ) : (
        <Table {...props} dataSource={data.results ?? []} />
      )}
    </Flex>
  );
}

export default DataTable;
