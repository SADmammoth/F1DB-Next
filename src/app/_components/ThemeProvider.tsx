'use client';

import { ConfigProvider, theme } from 'antd';
import React from 'react';

const ThemeProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#ff0026',
          colorLink: '#ffd6f1',
          colorBgBase: '#1d1e28',
        },
      }}>
      {children}
    </ConfigProvider>
  );
};

export default ThemeProvider;
