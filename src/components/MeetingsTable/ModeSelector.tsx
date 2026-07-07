'use client';

import { Segmented } from 'antd';
import { redirect } from 'next/navigation';

const ModeSelector = ({ mode }: { mode: 'ALL' | 'SCHEDULED' }) => {
  return (
    <Segmented
      value={mode}
      options={[
        {
          label: 'Scheduled Only',
          value: 'SCHEDULED',
        },
        {
          label: 'All',
          value: 'ALL',
        },
      ]}
      onChange={(mode) => {
        redirect(`?mode=${mode}`);
      }}
    />
  );
};

export default ModeSelector;
