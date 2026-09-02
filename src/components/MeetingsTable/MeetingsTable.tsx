import { DataService } from '@/services/DataService';
import { Alert, Flex, Table } from 'antd';
import { MeetingData } from './types';
import { expandableMeetingRow, meetingsColumns } from './meetingsTableParams';
import ModeSelector from './ModeSelector';
import { formatDate, weeksUntilMeeting } from '@/helpers/dateHelpers';
import SortingSelector from './SortingSelector';

type Props = {
  mode: 'ALL' | 'PAST' | 'SCHEDULED';
  sorting: 'ASC' | 'DESC';
};

export default async function MeetingsTable({ mode, sorting }: Props) {
  const { results: meetings, cached } = await DataService.meetings(mode);
  const sessions = await DataService.sessions();

  const meetingsData: MeetingData[] = meetings.map(
    ({ meeting_key, meeting_name, country_name, date_start, location }) => ({
      meeting_key: meeting_key.toString(),
      meeting_name,
      country_name,
      location,
      date_start: formatDate(new Date(date_start)),
      date_relative_start: weeksUntilMeeting(new Date(date_start)),
      sessions: sessions.results
        .map(
          ({
            session_name,
            meeting_key,
            date_start,
            location,
            country_name,
            session_key,
          }) => ({
            meeting_key: meeting_key.toString(),
            session_key: session_key.toString(),
            session_name,
            date_start: formatDate(new Date(date_start)),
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
    <Flex vertical gap='medium' align='stretch'>
      {cached ? <Alert title='Cached Data' type='warning' /> : null}
      <ModeSelector mode={mode} />
      <SortingSelector sorting={sorting} />
      <Table
        rowKey='meeting_key'
        dataSource={
          sorting === 'ASC' ? meetingsData : meetingsData.toReversed()
        }
        columns={meetingsColumns}
        expandable={expandableMeetingRow}
        scroll={{ x: true, y: 460 }}
        pagination={{ placement: ['bottomCenter'], pageSize: 6 }}
      />
    </Flex>
  );
}
