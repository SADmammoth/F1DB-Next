import { AntdRegistry } from '@ant-design/nextjs-registry';
import { Col, Layout, Row } from 'antd';
import { Content } from 'antd/es/layout/layout';
import ThemeProvider from '@/app/_components/ThemeProvider';
import ContentHeader from '@/app/_components/ContentHeader';
import { Suspense } from 'react';

const RootLayout = ({ children }: React.PropsWithChildren) => {
  return (
    <html lang='en'>
      <body style={{ margin: '0' }}>
        <ThemeProvider>
          <Suspense>
            <AntdRegistry>
              <Layout style={{ minHeight: '100vh' }}>
                <ContentHeader />
                <Content>
                  <Row style={{ padding: '24px 0' }}>
                    <Col span={22} offset={1}>
                      {children}
                    </Col>
                  </Row>
                </Content>
              </Layout>
            </AntdRegistry>
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
