'use client';

import { Line } from '@ant-design/charts';
import { Card } from 'antd';
import React from 'react';
import { PositionDataExtended } from './getGraphData';

type Props = {
  positionsDataExtended: PositionDataExtended[];
  safetyCarsDates: { date: Date[] }[];
  redFlagsDates: { date: Date[] }[];
  leaderLapsByDateMap: Map<Date, string>;
  pitPositions: PositionDataExtended[];
  raceEndTime: Date;
  dataByStartingPosition: Record<number, PositionDataExtended>;
  dataByFinalPosition: Record<number, PositionDataExtended>;
};

const RacePositionGraphView: React.FC<Props> = ({
  positionsDataExtended,
  pitPositions,
  leaderLapsByDateMap,
  dataByStartingPosition,
  dataByFinalPosition,
  raceEndTime,
  safetyCarsDates,
  redFlagsDates,
}) => {
  const safetyCarAnnotations = [
    {
      type: 'rangeX',
      data: safetyCarsDates,
      style: {
        fill: 'yellow',
        stroke: null,
      },
      xField: 'date',
      label: {
        text: 'SC',
        position: 'top',
        dy: -25,
        style: {
          fill: 'yellow',
        },
      },
    },
  ];

  const redFlagsAnnotations = [
    {
      type: 'rangeX',
      data: redFlagsDates,
      style: {
        fill: 'red',
      },
      xField: 'date',
      label: {
        text: 'Red Flag',
        position: 'top',
        dy: -25,
        style: {
          fill: 'red',
        },
      },
    },
  ];

  const pitsAnnotations = [
    {
      type: 'point',
      data: pitPositions,
      sizeField: 7,
      scale: {
        y: {
          key: 'left',
        },
      },
      colorField: 'color',
      seriesField: 'driverName',
      xField: 'date',
      yField: 'position',
      legend: false,
      label: {
        text: 'P',
        dy: 0,
        fill: 'white',
      },
      shapeField: 'square',
    },
  ];

  const startFinishAnnotation = {
    type: 'lineX',
    data: [
      {
        date: raceEndTime,
      },
    ],
    style: {
      lineWidth: 1,
      stroke: 'white',
    },
    label: {
      text: 'Race End',
      position: 'top',
      dy: -25,
    },
    xField: 'date',
    legend: false,
  };

  const config = {
    data: positionsDataExtended,
    colorField: 'color',
    seriesField: 'driverName',
    scale: {
      color: {
        type: 'identity',
      },
      y: {
        range: [0, 1],
      },
    },
    inset: 20,
    height: 500,
    xField: 'date',
    yField: 'position',
    style: {
      lineWidth: 2,
      lineDash: (driverData: PositionDataExtended[]) => {
        const variants = [
          undefined,
          [4, 4],
          [10, 10],
          [6, 6, 1, 6],
          [6, 6, 1, 6, 1, 6],
          [6, 6, 1, 6, 1, 6, 1, 6],
        ];
        console.log(driverData[0]?.lineVariantNumber);
        return variants[driverData[0]?.lineVariantNumber ?? 0];
      },
    },
    axis: {
      y: {
        tickCount: Object.keys(dataByStartingPosition).length,
        nice: true,
        grid: null,
        labelDirection: 'negative',
        position: 'left',
        title: 'Driver - Start Position',
      },
      x: {
        transform: [],
        tickMethod: () => [...leaderLapsByDateMap.keys()],
        labelFormatter: (value: Date) => {
          return leaderLapsByDateMap.get(value);
        },
        title: 'Leader Laps',
      },
    },
    theme: 'dark',
    tooltip: {
      items: [
        {
          channel: 'y',
          field: 'positionLabel',
        },
      ],
    },
    children: [
      {
        type: 'line',
        yField: 'position',
        scale: {
          y: {
            key: 'left',
          },
        },
        axis: {
          y: {
            position: 'left',
            labelFormatter: (labelPosition: number) => {
              const driver = dataByStartingPosition[labelPosition];
              if (!driver) {
                return `P${labelPosition} `;
              }
              return driver.driverName + ` - P${labelPosition} `;
            },
          },
          title: 'Driver - Start Position',
        },
        annotations: [],
      },
      {
        type: 'line',
        yField: 'position',
        scale: {
          y: {
            key: 'right',
          },
        },
        axis: {
          y: {
            position: 'right',
            grid: null,
            labelDirection: 'positive',
            labelFormatter: (labelPosition: number) => {
              const driver = dataByFinalPosition[labelPosition];
              if (!driver) {
                return ` P${labelPosition}`;
              }
              return ` P${labelPosition} - ` + driver.driverName;
            },
            title: 'Driver - Finish Position',
          },
        },

        style: {
          strokeOpacity: 0,
        },
      },
    ],
    annotations: [
      ...pitsAnnotations,
      ...safetyCarAnnotations,
      startFinishAnnotation,
      ...redFlagsAnnotations,
    ],
  };
  return (
    <Card>
      <Line {...config} />
    </Card>
  );
};

export default RacePositionGraphView;
