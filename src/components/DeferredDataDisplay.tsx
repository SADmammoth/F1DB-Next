'use client';

import { ResponseType } from '@/lib/services/CachingService';
import { Alert, Flex } from 'antd';
import { ReactNode, use } from 'react';

type Props<T extends object> = {
  dataPromise: Promise<ResponseType<T>>;
  render: (data: T) => ReactNode;
};

function DeferredDataDisplay<T extends object>({
  dataPromise,
  render,
}: Props<T>) {
  const data = use(dataPromise);
  return (
    <Flex vertical>
      {data.cached && <Alert title='Cached Data' type='warning' />}
      {!data.cached && data.error ? (
        <Alert title='Failed to load' type='error' />
      ) : (
        render(data.results)
      )}
    </Flex>
  );
}

export default DeferredDataDisplay;
