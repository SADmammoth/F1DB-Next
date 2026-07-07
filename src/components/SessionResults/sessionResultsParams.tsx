'use client';

export const qualifyingSessionResultsColumns = [
  {
    dataIndex: 'position',
    title: 'P',
    key: 'position',
    width: 5,
    fixed: true,
  },
  {
    dataIndex: 'driverName',
    title: 'Driver',
    key: 'driver',
  },
  {
    dataIndex: 'Q1',
    title: 'Q1',
    key: 'Q1',
  },
  {
    dataIndex: 'Q2',
    title: 'Q2',
    key: 'Q2',
  },
  {
    dataIndex: 'Q3',
    title: 'Q3',
    key: 'Q3',
  },
];

export const raceSessionResultsColumns = [
  {
    dataIndex: 'position',
    title: 'P',
    key: 'position',
    width: 5,
    fixed: true,
  },
  {
    dataIndex: 'driverName',
    title: 'Driver',
    key: 'driver',
  },
  {
    dataIndex: 'gapToLeaderFormatted',
    title: 'Gap to Leader',
    key: 'gapToLeaderFormatted',
  },
];
