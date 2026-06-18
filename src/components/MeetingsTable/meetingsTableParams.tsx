'use client';

import { ExpandableConfig } from 'antd/es/table/interface';
import { MeetingData } from './types';
import { Table } from 'antd';
import { ColumnProps } from 'antd/es/table';

export const meetingsColumns: ColumnProps<MeetingData>[] = [
  {
    dataIndex: 'meeting_name',
    title: 'Name',
    key: 'name',
  },
  {
    dataIndex: 'location',
    title: 'Location',
    key: 'location',
  },
];

export const expandableMeetingRow: ExpandableConfig<MeetingData> = {
  expandedRowRender: ({ sessions }) => (
    <Table dataSource={sessions} columns={sessionColumns} pagination={false} />
  ),
};

export const sessionColumns = [
  {
    dataIndex: 'session_name',
    title: 'Name',
    key: 'name',
  },
  {
    dataIndex: 'country_name',
    title: 'Country',
    key: 'country',
  },
  {
    dataIndex: 'date_start',
    title: 'Date',
    key: 'date',
  },
  {
    dataIndex: 'location',
    title: 'Location',
    key: 'location',
  },
];
