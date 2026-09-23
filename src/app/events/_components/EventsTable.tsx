'use client';

import { EventData } from '@/app/lib/types/events';
import { Descriptions, Flex, Table } from 'antd';
import Link from 'next/link';
import { Suspense, useEffect, useState, useTransition } from 'react';
import FilterSelector from './FilterSelector';
import SortSelector from './SortSelector';
import { useSearchParams } from 'next/navigation';
import DataTable from '@/app/_components/DataTable';
import { useRouter } from 'next/navigation';
import { ResponseType } from '@/app/lib/services/CachingService';

type Props = {
  eventsDataPromise: Promise<ResponseType<EventData[]>>;
  loading?: boolean;
  filter?: string;
  sort?: string;
};

export default function EventsTable({
  eventsDataPromise,
  filter,
  sort,
}: Props) {
  const [currentFilter, setCurrentFilter] = useState(filter);
  const [currentSort, setCurrentSort] = useState(sort);
  const params = useSearchParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (filter === currentFilter) {
      return;
    }
    startTransition(() => {
      const newParams = new URLSearchParams(params);
      if (!currentFilter) {
        newParams.delete('filter');
      } else {
        newParams.set('filter', currentFilter);
      }
      router.replace(`?${newParams.toString()}`);
    });
  }, [currentFilter, filter, params, router]);

  useEffect(() => {
    if (sort === currentSort) {
      return;
    }
    startTransition(() => {
      const newParams = new URLSearchParams(params);
      if (!currentSort) {
        newParams.delete('sort');
      } else {
        newParams.set('sort', currentSort);
      }
      router.replace(`?${newParams.toString()}`);
    });
  }, [currentSort, sort, params, router]);

  return (
    <Flex vertical gap={10}>
      <Flex justify='space-between'>
        <FilterSelector
          filter={currentFilter ?? 'ALL'}
          onChange={setCurrentFilter}
        />
        <SortSelector sort={currentSort ?? 'ASC'} onChange={setCurrentSort} />
      </Flex>
      <Suspense key={JSON.stringify(params)} fallback={<Table loading />}>
        <DataTable
          loading={isPending}
          rowKey='meeting_key'
          dataPromise={eventsDataPromise}
          columns={[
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
          ]}
          expandable={{
            expandedRowRender: ({ sessions }) => (
              <Descriptions
                colon={false}
                column={1}
                style={{ paddingLeft: 50 }}>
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
          }}
          scroll={{ x: true, y: 460 }}
          pagination={{ placement: ['bottomCenter'], pageSize: 6 }}
        />
      </Suspense>
    </Flex>
  );
}
