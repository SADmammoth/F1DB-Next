'use client';

import { ResponseType } from '@/lib/services/CachingService';
import { Alert, Flex, Select, SelectProps } from 'antd';
import React, { useEffect, useState, useTransition } from 'react';

export type Options = { label: string; value: string }[];

type Props = {
  fetchOptions: () => Promise<ResponseType<Options>>;
} & SelectProps;

const ClientDataSelector = ({ fetchOptions, ...selectProps }: Props) => {
  const [optionsResponse, setOptionsResponse] = useState<ResponseType<Options>>(
    {
      results: [],
      error: false,
      cached: false,
    }
  );
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    startTransition(async () => {
      const options = await fetchOptions();

      setOptionsResponse(options);
    });
  }, []);

  return (
    <Flex vertical>
      {optionsResponse.cached && <Alert title='Cached Data' type='warning' />}
      {optionsResponse.error ? (
        <Select
          options={[{ label: 'Failed to load options' }]}
          {...selectProps}
        />
      ) : (
        <Select
          loading={isPending}
          options={optionsResponse.results ?? []}
          {...selectProps}
        />
      )}
    </Flex>
  );
};

export default ClientDataSelector;
