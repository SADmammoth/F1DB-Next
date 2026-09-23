'use client';

import { ResponseType } from '@/app/lib/services/CachingService';
import { TableColumnProps, TableProps } from 'antd';
import React, { use } from 'react';
import DataTable from './DataTable';

type Props<T> = {
  dataPromise: Promise<ResponseType<T[]>>;
  columnsPromise: Promise<TableColumnProps<T>[]>;
} & TableProps<T>;

function DataTableWithDynamicColumns<T>({
  dataPromise,
  columnsPromise,
  ...props
}: Props<T>) {
  const columns = use(columnsPromise);
  return <DataTable {...props} dataPromise={dataPromise} columns={columns} />;
}

export default DataTableWithDynamicColumns;
