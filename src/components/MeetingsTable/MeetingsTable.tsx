import { DataService } from '@/services/DataService';
import { Alert, Flex, Table } from 'antd';
import { MeetingData } from './types';
import { expandableMeetingRow, meetingsColumns } from './meetingsTableParams';
import ModeSelector from './ModeSelector';

type Props = {
  mode: 'ALL' | 'SCHEDULED';
};

export default async function MeetingsTable({ mode }: Props) {
  const scheduledOnly = mode === 'SCHEDULED' ? true : false;
  const { results: meetings, cached } = await DataService.meetings(
    scheduledOnly
  );
  const sessions = await DataService.sessions();

  const meetingsData: MeetingData[] = meetings.map(
    ({ meeting_key, meeting_name, country_name, date_start, location }) => ({
      meeting_key: meeting_key.toString(),
      meeting_name,
      country_name,
      location,
      date_start: new Date(date_start).toLocaleString('en-EN', {
        timeZone: 'Europe/Minsk',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        hourCycle: 'h24',
      }),
      sessions: sessions.results
        .map(
          ({
            session_name,
            meeting_key,
            date_start,
            location,
            country_name,
          }) => ({
            meeting_key: meeting_key.toString(),
            session_name,
            date_start: new Date(date_start).toLocaleString('en-EN', {
              timeZone: 'Europe/Minsk',
              year: 'numeric',
              month: 'short',
              day: 'numeric',
              hour: 'numeric',
              minute: 'numeric',
              hourCycle: 'h24',
            }),
            location,
            country_name,
          })
        )
        .filter(
          ({ meeting_key: session_meeting_key }) =>
            meeting_key.toString() === session_meeting_key
        ),
    })
  );
  return (
    <Flex vertical>
      {cached ? <Alert title='Cached Data' type='warning' /> : null}
      <ModeSelector mode={mode} />
      <Table
        rowKey='meeting_key'
        dataSource={meetingsData}
        columns={meetingsColumns}
        expandable={expandableMeetingRow}
      />
    </Flex>
  );
}
