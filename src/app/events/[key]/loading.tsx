import { Flex, Spin } from 'antd';

export default async function Loading() {
  return (
    <Flex vertical gap='medium' align='stretch'>
      <Spin size='large' />
    </Flex>
  );
}
