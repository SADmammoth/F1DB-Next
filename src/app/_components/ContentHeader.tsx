'use client';

import { usePathname } from 'next/navigation';
import { Header } from 'antd/es/layout/layout';
import { Col, Flex, Row } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';

const ContentHeader = () => {
  const pathname = usePathname();
  const router = useRouter();

  const titleMap: Record<string, string> = {
    '/events': 'Events',
    '/drivers': 'Drivers',
    '/teams': 'Teams',
  };
  return (
    titleMap[pathname] && (
      <Header style={{ padding: 0 }}>
        <Row>
          <Col span={22} offset={1}>
            <Flex gap={5}>
              <ArrowLeftOutlined
                onClick={() => {
                  router.back();
                }}
              />
              {titleMap[pathname]}
            </Flex>
          </Col>
        </Row>
      </Header>
    )
  );
};

export default ContentHeader;
