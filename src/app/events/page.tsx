import { DataService } from '@/services/DataService';
import { Alert, Table } from 'antd';

export default async function Events() {
  const { results: events, cached } = await DataService.events();
  console.log(await DataService.events());
  return (
    <>
      {cached ? <Alert title='Cached Data' type='warning' /> : null}
      <Table
        dataSource={
          events?.map(
            ({ session_name, date_start, country_name, location }) => ({
              session_name,
              date_start: new Date(date_start).toLocaleString('en-EN', {
                timeZone: 'Europe/Minsk',
                year: 'numeric',
                month: 'short',
                hour: 'numeric',
                minute: 'numeric',
                hourCycle: 'h24',
              }),
              location,
              country_name,
            })
          ) ?? []
        }
        columns={[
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
        ]}
      />
    </>
  );
}
