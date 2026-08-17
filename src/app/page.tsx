'use client';

import { Card, Col, List, Row } from 'antd';
import Link from 'next/link';

export default function Home() {
  return (
    <Row justify='center' align='middle' style={{ height: '100vh' }}>
      <Col>
        <Card title='Links' style={{ height: '400px', width: '300px' }}>
          <List
            dataSource={[
              {
                href: '/events',
                title: 'Events',
                key: 'events',
              },
              {
                href: '/drivers',
                title: 'Drivers',
                key: 'drivers',
              },
              {
                href: '/teams',
                title: 'Teams',
                key: 'teams',
              },  
            ]}
            renderItem={({ href, title, key }) => (
              <List.Item key={key}>
                <Link href={href}>{title}</Link>
              </List.Item>
            )}
            size='large'
          />
        </Card>
      </Col>
    </Row>
  );
}
