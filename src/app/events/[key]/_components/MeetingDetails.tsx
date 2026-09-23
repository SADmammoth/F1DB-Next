'use client';

import { ResponseType } from '@/app/lib/services/CachingService';
import { Meeting } from '@/app/lib/services/F1ApiService';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { Alert, Card, Flex, Typography } from 'antd';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { use } from 'react';

type Props = { meetingPromise: Promise<ResponseType<Meeting>> };

const MeetingDetails = ({ meetingPromise }: Props) => {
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
      <Image
        src={meetingData.results.circuit_image}
        alt={meetingData.results.circuit_short_name}
        height={200}
        width={200}
      />
    </Card>
  );
};

export default MeetingDetails;
