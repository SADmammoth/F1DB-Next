'use client';

import {
  PositionDataExtended,
  RacePositionsGraphData,
} from '@/lib/types/positions';
import { ResponseType } from '@/lib/services/CachingService';
import { Line } from '@ant-design/charts';
import { Alert, Card } from 'antd';
import React, { use } from 'react';

type Props = {
  racePositionsGraphDataPromise: Promise<ResponseType<RacePositionsGraphData>>;
  driversNames?: 'short' | 'full';
};

const RacePositionsGraph: React.FC<Props> = ({
  racePositionsGraphDataPromise,
  driversNames = 'short',
}) => {
  const { results, cached, error } = use(racePositionsGraphDataPromise);

  if (error && !cached) {
    return (
      <Card>
        <Alert type='error' title='Failed to load' />
      </Card>
    );
  }

  const {
    positionsDataExtended,
    safetyCarsDates,
    redFlagsDates,
    leaderLapsByDateMap,
    pitPositions,
    raceEndTime,
    dataByStartingPosition,
    dataByFinalPosition,
  } = results;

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
        stroke: null,
      },
      xField: 'date',
      label: {
        text: 'Red Flag',
        position: 'top',
        dy: -25,
        style: {
          stroke: 'none',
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
      seriesField: 'driverNameAcronym',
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
    seriesField: 'driverNameAcronym',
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
              return (
                (driversNames === 'short'
                  ? driver.driverNameAcronym
                  : driver.driverLastName) + ` - P${labelPosition} `
              );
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
              return ` P${labelPosition} - ` + driver.driverNameAcronym;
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
    <>
      {cached && <Alert title='Cached Data' type='warning' />}
      <Line {...config} />
    </>
  );
};

export default RacePositionsGraph;
