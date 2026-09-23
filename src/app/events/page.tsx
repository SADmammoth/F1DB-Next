import { Flex } from 'antd';
import { FilterSearchParam, SortSearchParam } from '../../lib/types/events';
import { getMeetingData } from '../../api/getMeetingData';
import EventsTable from './_components/EventsTable';

type Props = {
  searchParams: Promise<{
    filter: FilterSearchParam;
    sort: SortSearchParam;
  }>;
};

export default async function Events({ searchParams }: Props) {
  const { filter = 'ALL', sort = 'ASC' } = await searchParams;
  const meetingDataPromise = getMeetingData(filter, sort);

  return (
    <Flex vertical gap='medium' align='stretch'>
      <EventsTable
        eventsDataPromise={meetingDataPromise}
        filter={filter}
        sort={sort}
      />
    </Flex>
  );
}
