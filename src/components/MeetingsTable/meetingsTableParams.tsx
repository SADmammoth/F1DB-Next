'use client';

import { ExpandableConfig } from 'antd/es/table/interface';
import { MeetingData, SessionsData } from './types';
import { Descriptions, Divider, Typography } from 'antd';
import { ColumnProps } from 'antd/es/table';
import { DownOutlined, RightOutlined } from '@ant-design/icons';
const { Text } = Typography;

export const meetingsColumns: ColumnProps<MeetingData>[] = [
  {
    dataIndex: 'meeting_name',
    title: 'Name',
    key: 'name',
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
