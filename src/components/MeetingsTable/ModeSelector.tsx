'use client';

import { Segmented } from 'antd';
import { redirect, useSearchParams } from 'next/navigation';

const ModeSelector = ({ mode }: { mode: 'ALL' | 'SCHEDULED' | 'PAST' }) => {
  const params = useSearchParams();
  return (
    <Segmented
      value={mode}
      options={[
        {
          label: 'Scheduled Only',
          value: 'SCHEDULED',
        },
        {
          label: 'Past',
          value: 'PAST',
        },
        {
          label: 'All',
          value: 'ALL',
        },
      ]}
      onChange={(mode) => {
        const newParams = new URLSearchParams(params);
        newParams.set('mode', mode);
        redirect(`?${newParams.toString()}`);
      }}
    />
  );
};

export default ModeSelector;
