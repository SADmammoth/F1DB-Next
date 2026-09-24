'use client';

import DeferredDataDisplay from '@/components/DeferredDataDisplay';
import { formatLapTime } from '@/lib/dateHelpers';
import { ResponseType } from '@/lib/services/CachingService';
import { Meeting } from '@/lib/services/OpenF1ApiService';
import { FastestLapData, MeetingDetailsData } from '@/lib/types/events';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { Alert, Card, Flex, Typography, Descriptions, Spin } from 'antd';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { Suspense, use } from 'react';

type Props = {
  meetingPromise: Promise<ResponseType<Meeting>>;
  qualifyingFastestLapPromise: Promise<ResponseType<FastestLapData>>;
  raceFastestLapPromise: Promise<ResponseType<FastestLapData>>;
};

const MeetingDetails = ({
  meetingPromise,
  raceFastestLapPromise,
  qualifyingFastestLapPromise,
}: Props) => {
  const meetingData = use(meetingPromise);
  const router = useRouter();

  if (meetingData.error && !meetingData.cached) {
    return (
      <Card>
        <Alert type='error' title='Failed to load' />
      </Card>
    );
  }

  return (
    <Card
      title={
        <Flex gap={5}>
          <ArrowLeftOutlined onClick={router.back} />
          <Typography>{meetingData.results.meeting_name}</Typography>
        </Flex>
      }>
      <Flex gap={20} align='center'>
        <Image
          src={meetingData.results.circuit_image}
          alt={meetingData.results.circuit_short_name}
          height={200}
          width={200}
        />
        <div style={{ width: '100%' }}>
          <Descriptions
            column={1}
            size={'large'}
            items={[
              {
                label: 'Circuit',
                children: meetingData.results.circuit_short_name,
              },
              {
                label: 'Fastest Race Lap',
                children: (
                  <Suspense fallback={<Spin size='small' />}>
                    <DeferredDataDisplay
                      dataPromise={raceFastestLapPromise}
                      render={(fastestLap) => (
                        <>
                          {formatLapTime(fastestLap.timeMS / 1000)} -{' '}
                          {fastestLap.driverName} (
                          {fastestLap.date.getFullYear()})
                        </>
                      )}
                    />
                  </Suspense>
                ),
              },
              {
                label: 'Fastest Qualifying Lap',
                children: (
                  <Suspense fallback={<Spin size='small' />}>
                    <DeferredDataDisplay
                      dataPromise={qualifyingFastestLapPromise}
                      render={(fastestLap) => (
                        <>
                          {formatLapTime(fastestLap.timeMS / 1000)} -{' '}
                          {fastestLap.driverName} (
                          {fastestLap.date.getFullYear()})
                        </>
                      )}
                    />
                  </Suspense>
                ),
              },
            ]}
          />
        </div>
      </Flex>
    </Card>
  );
};

export default MeetingDetails;
