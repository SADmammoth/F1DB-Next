'use client';

import { Segmented } from 'antd';

type Props = {
  filter: string;
  onChange: (filter: string) => void;
};

const FilterSelector = ({ filter, onChange }: Props) => {
  return (
    <Segmented
      value={filter}
      options={[
        {
          label: 'All',
          value: 'ALL',
        },
        {
          label: 'Past',
          value: 'PAST',
        },
        {
          label: 'Scheduled',
          value: 'SCHEDULED',
        },
      ]}
      onChange={onChange}
    />
  );
};

export default FilterSelector;
