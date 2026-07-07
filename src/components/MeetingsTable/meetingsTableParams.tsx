'use client';

import { ExpandableConfig } from 'antd/es/table/interface';
import { MeetingData } from './types';
import { Descriptions } from 'antd';
import { ColumnProps } from 'antd/es/table';
import Link from 'next/link';

export const meetingsColumns: ColumnProps<MeetingData>[] = [
  {
    dataIndex: 'meeting_name',
    title: 'Name',
    key: 'name',
    render: (name, { meeting_key }) => (
      <Link href={`/events/${meeting_key}`}>{name}</Link>
    ),
  },
  {
    dataIndex: 'date_relative_start',
    title: 'Date',
    key: 'date',
  },
  {
    dataIndex: 'country_name',
    title: 'Country',
    key: 'country',
  },
  {
    dataIndex: 'location',
    title: 'Location',
    key: 'location',
  },
];

export const expandableMeetingRow: ExpandableConfig<MeetingData> = {
  expandedRowRender: ({ sessions }) => (
    <Descriptions colon={false} column={1} style={{ paddingLeft: 50 }}>
      {sessions.map(({ session_key, date_start, session_name }) => (
        <>
          <Descriptions.Item key={session_key} label={date_start}>
            {session_name}
          </Descriptions.Item>
        </>
      ))}
    </Descriptions>
  ),
  rowExpandable: ({ sessions }) => sessions && sessions.length > 0,
};
