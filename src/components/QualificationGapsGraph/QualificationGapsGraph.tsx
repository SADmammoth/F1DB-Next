import React from 'react';
import QualificationGapsGraphView from './QualificationGapsGraphView';
import { DataService } from '@/services/DataService';
import Color from 'colorjs.io';
import Image from 'next/image';
import { Card, Flex } from 'antd';
import Text from 'antd/es/typography/Text';

type Props = {
  meeting: string;
  session: string;
};

const QualificationGapsGraph: React.FC<Props> = async ({
  meeting,
  session,
}) => {
  const { results: drivers, error: driversError } = await DataService.drivers(
    meeting,
    null,
    session
  );
  const { results: sessionResults, error: sessionResultsError } =
    await DataService.sessionResults([session]);
  const { results: laps, error: lapsError } = await DataService.laps(session);

  const pole = sessionResults.find(({ position }) => position === 1);

  const poleTime = pole.duration[2];
  const bestLap = laps.find(({ lap_duration }) => lap_duration === poleTime);
  const leaderStSpeed = bestLap.st_speed;
  const carSizePx = 60;
  const carLifeSizeMeters = 5.5;
  const scale = carSizePx / carLifeSizeMeters;

  const distances = sessionResults
    .toSorted((a, b) => a.position - b.position)
    .filter(({ gap_to_leader }) => gap_to_leader[2] !== null)
    .reduce((distances, { driver_number, gap_to_leader }, i) => {
      const driver = drivers.find(
        (driver) => driver.driver_number === driver_number
      );
      const distanceToLeaderMeters =
        gap_to_leader[2] * ((leaderStSpeed * 1000) / 3600);
      const distanceToLeaderPx = scale * distanceToLeaderMeters;

      const offsetY = i % 2 ? 40 : -40;

      const overlap = distances.find(({ x, y, driver: d }) => {
        return Math.abs(x - distanceToLeaderPx) < carSizePx && y === offsetY;
      });
      if (overlap) {
        const secondOverlap = distances.find(({ x, y, driver: d }) => {
          return Math.abs(x - distanceToLeaderPx) < carSizePx && y === -offsetY;
        });
        if (secondOverlap) {
          distances.push({
            x: distanceToLeaderPx,
            y:
              secondOverlap.y < 0
                ? secondOverlap.y + 40 * 4
                : secondOverlap.y + 40 * 2,
            carSizePx,
            driver,
            gap: gap_to_leader[2],
          });
          return distances;
        }
        distances.push({
          x: distanceToLeaderPx,
          y: -carSizePx,
          carSizePx,
          driver,
          gap: gap_to_leader[2],
        });
        return distances;
      }

      distances.push({
        x: distanceToLeaderPx,
        y: offsetY,
        carSizePx,
        driver,
        gap: gap_to_leader[2],
      });
      return distances;
    }, []);

  const maxYOffset = distances.reduce(
    (max, distance) => Math.max(max, distance.y),
    distances[0].y
  );

  return (
    <QualificationGapsGraphView
      distances={distances}
      scale={scale}
      maxYOffset={maxYOffset}
    />
  );
};

export default QualificationGapsGraph;
