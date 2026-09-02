'use client';

import {
  SortAscendingOutlined,
  SortDescendingOutlined,
} from '@ant-design/icons';
import { Segmented } from 'antd';
import { redirect, useSearchParams } from 'next/navigation';

const SortingSelector = ({ sorting }: { sorting: 'ASC' | 'DESC' }) => {
  const params = useSearchParams();

  return (
    <Segmented
      value={sorting}
      options={[
        {
          icon: <SortAscendingOutlined />,
          value: 'ASC',
        },
        {
          icon: <SortDescendingOutlined />,
          value: 'DESC',
        },
      ]}
      onChange={(sorting) => {
        const newParams = new URLSearchParams(params);
        newParams.set('sorting', sorting);
        redirect(`?${newParams.toString()}`);
      }}
    />
  );
};

export default SortingSelector;
