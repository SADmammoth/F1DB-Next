import { DataService } from '@/services/DataService';
import { Alert, Table } from 'antd';
import { renderTeamName } from '../../helpers/renderers/renderTeamName';
import { renderDriverPhoto } from '@/helpers/renderers/renderDriverPhoto';

export default async function Drivers() {
  const { results: drivers, cached } = await DataService.drivers();
  return (
    <>
      {cached ? <Alert title='Cached Data' type='warning' /> : null}
      <Table
        rowKey='name_acronym'
        dataSource={drivers ?? []}
        columns={[
          {
            dataIndex: 'full_name',
            title: 'Name',
            key: 'name',
            //   render: (name) => {
            //     return <Link href='#'>{name}</Link>;
            //   },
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
            dataIndex: 'headshot_url',
            title: 'Photo',
            key: 'photo',
            render: renderDriverPhoto,
          },
          {
            dataIndex: 'team_name',
            title: 'Team',
            key: 'team',
            render: renderTeamName,
          },
        ]}
        scroll={{ x: true, y: 480 }}
        pagination={{ placement: ['bottomCenter'], pageSize: 5 }}
      />
    </>
  );
}
