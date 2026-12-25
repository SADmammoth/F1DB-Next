'use client';

import ClientDataSelector, { Options } from '@/components/ClientDataSelector';
import { ResponseType } from '@/lib/services/CachingService';
import { Flex } from 'antd';
import FormItem from 'antd/es/form/FormItem';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTransition } from 'react';

type Props = {
  meetingsPromise: Promise<ResponseType<Options>>;
};

const GraphsSelector = ({ meetingsPromise }: Props) => {
  const [, startTransition] = useTransition();
  const searchParams = useSearchParams();
  const router = useRouter();

  const setMeetingKey = (newMeetingKey: string) =>
    startTransition(() => {
      const newParams = new URLSearchParams(searchParams);
      if (!newMeetingKey) {
        newParams.delete('meetingKey');
      } else {
        newParams.set('meetingKey', newMeetingKey);
      }
      router.replace(`?${newParams.toString()}`);
    });
  return (
    <Flex vertical>
      <FormItem label={'Meeting'}>
        <ClientDataSelector
          defaultValue={
            'meetingKey' in searchParams && searchParams.meetingKey?.toString()
          }
          fetchOptions={() => meetingsPromise}
          onChange={(meetingKey) => setMeetingKey(meetingKey)}
        />
      </FormItem>
    </Flex>
  );
};

export default GraphsSelector;
