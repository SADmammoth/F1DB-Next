'use client';

import { Select } from 'antd';
type Props = {
  sort: string;
  onChange: (sort: string) => void;
};

const SortSelector = ({ sort, onChange }: Props) => {
  return (
    <div>
      <Select
        value={sort}
        options={[
          {
            label: 'Old first',
            value: 'ASC',
          },
          { label: 'New first', value: 'DESC' },
        ]}
        showSearch={false}
        onChange={onChange}
      />
    </div>
  );
};

export default SortSelector;
