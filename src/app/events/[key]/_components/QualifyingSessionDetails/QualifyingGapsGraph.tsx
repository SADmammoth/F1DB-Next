'use client';

import { use, useState } from 'react';
import { Alert, Card } from 'antd';
import { Scatter } from '@ant-design/charts';
import { QualifyingGapData } from '@/lib/types/gaps';
import { ResponseType } from '@/lib/services/CachingService';
import { CarData } from '@/lib/types/carData';
import Color from 'colorjs.io';

type Props = {
  qualifyingGapsPromise: Promise<ResponseType<QualifyingGapData[]>>;
  carDataPromise: Promise<ResponseType<CarData>>;
  driversNames?: 'short' | 'full';
};

function QualifyingGapsGraph({
  qualifyingGapsPromise,
  carDataPromise,
  driversNames = 'short',
}: Props) {
  const {
    results: qualifyingGapsResults,
    cached: qualifyingGapsCached,
    error: qualifyingGapsError,
  } = use(qualifyingGapsPromise);
  const {
    results: carDataResults,
    cached: carDataCached,
    error: carDataError,
  } = use(carDataPromise);
  const [chartScale, setChartScale] = useState(1);

  if (
    (qualifyingGapsError && !qualifyingGapsCached) ||
    (carDataError && !carDataCached)
  ) {
    return (
      <Card>
        <Alert type='error' title='Failed to load' />
      </Card>
    );
  }
  const config = {
    height: 520,
    xField: 'distanceToLeaderMeters',
    yField: (data: QualifyingGapData) => data.result.position,
    data: qualifyingGapsResults,
    inset: 10,
    scale: {
      y: {
        range: [0, 1],
      },
    },
    axis: {
      y: {
        tickCount: Object.keys(qualifyingGapsResults).length,
        nice: true,
        title: 'Position',
        labelFormatter: (labelPosition: number) => {
          const result = qualifyingGapsResults.find(
            ({ result }) => result.position === labelPosition
          );
          if (!result) {
            return `P${labelPosition} `;
          }
          return (
            (driversNames === 'short'
              ? result.driver?.name_acronym
              : result.driver?.last_name) + ` - P${labelPosition} `
          );
        },
      },
      x: {
        tickCount: 100 / 5.5,
        title: 'Distance to Leader',
        labelFormatter: (value: number) => {
          return `${value}m`;
        },
      },
    },
    labels: [
      {
        text: ({ q3GapToLeader }: QualifyingGapData) =>
          q3GapToLeader ? `${q3GapToLeader}s` : `Leader`,
        style: {
          dx: 65,
          dy: (carDataResults.carWidthMeters * chartScale) / 3.5,
        },
      },
    ],
    theme: 'dark',
    tooltip: {
      items: [
        {
          channel: 'x',
          field: 'distanceToLeaderMeters',
          title: 'Distance to Leader',
          valueFormatter: (value: number) => {
            return `${value.toPrecision(2)}m`;
          },
        },
      ],
    },
    children: [
      {
        type: 'image',
        encode: {
          src: '/car2026.svg',
        },
        style: {
          width: carDataResults.carLengthMeters * chartScale,
          height: carDataResults.carWidthMeters * chartScale,
          transform: `translateX(${
            (carDataResults.carLengthMeters * chartScale) / 2
          }px)`,
          filter: ({ driver }: QualifyingGapData) =>
            `hue-rotate(${
              new Color(`#${driver?.team_colour}`).hsl.h ?? 0
            }deg) saturate(${new Color(`#${driver?.team_colour}`).hsl.s}%)`,
        },
      },
    ],
  };

  return (
    <>
      {(carDataCached || qualifyingGapsCached) && (
        <Alert title='Cached Data' type='warning' />
      )}
      <Scatter
        {...config}
        onReady={(plot) => {
          const { chart } = plot;
          chart.on('afterrender', () => {
            const xScale = chart.getScaleByChannel('x');

            const { domain } = xScale.getOptions();
            const { width } = chart.getCoordinate().getOptions();

            const [min, max] = domain;

            const pixelsPerMeter = width / (max - min);

            setChartScale(pixelsPerMeter);
          });
        }}
      />
    </>
  );
}

export default QualifyingGapsGraph;
