import { renderCarPhoto } from '@/helpers/renderers/renderCarPhoto';
import { DataService } from '@/services/DataService';
import { Alert, Table } from 'antd';

export default async function Teams() {
  const { results: pastMeetings, cached: meetingsCached } =
    await DataService.meetings('PAST');
  const lastMeeting = pastMeetings.toSorted(
    (a, b) =>
      new Date(b.date_start).valueOf() - new Date(a.date_start).valueOf()
  )[0];
  const { results: teams, cached: teamsCached } = await DataService.teams(
    lastMeeting.meeting_key
  );

  const teamsData = teams.map((team) => {
    const nameKey = team.team_name.toLocaleLowerCase().replaceAll(/\s/g, '');
    return {
      ...team,
      carImage: `https://media.formula1.com/image/upload/c_lfill,w_3392/q_auto/v1740000001/common/f1/2026/${nameKey}/2026${nameKey}carright.webp`,
    };
  });

  return (
    <>
      {meetingsCached || teamsCached ? (
        <Alert title='Cached Data' type='warning' />
      ) : null}
      <Table
        rowKey='name'
        dataSource={teamsData ?? []}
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
            render: renderCarPhoto,
          },
        ]}
        scroll={{ x: true, y: 480 }}
        pagination={{ placement: ['bottomCenter'], pageSize: 5 }}
      />
    </>
  );
}
