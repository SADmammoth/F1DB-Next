'use client';

import {
  CaretUpFilled,
  ArrowUpOutlined,
  CaretDownFilled,
} from '@ant-design/icons';
import { Card, Flex } from 'antd';
import Text from 'antd/es/typography/Text';
import Color from 'colorjs.io';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';

type Props = {
  distances: { x: number; y: number }[];
  scale: number;
  maxYOffset: number;
};

const QualificationGapsGraphView: React.FC<Props> = ({
  distances,
  scale,
  maxYOffset,
}) => {
  const lastDistance = distances[distances.length - 1];
  const maxX = lastDistance.x + lastDistance.carSizePx / 2;
  const viewBox = useRef<HTMLDivElement>(null);
  const axisScale = 10;
  const [axis, setAxis] = useState([]);
  useEffect(() => {
    if (!viewBox.current) {
      return;
    }
    const viewBoxWidth = viewBox.current?.scrollWidth;
    const newAxis = new Array(Math.floor(viewBoxWidth / scale / axisScale))
      .fill(0)
      .map((_, i) => ({
        offset: i * scale * axisScale,
        label: `${i * axisScale}m`,
      }));
    setAxis(newAxis);
  }, [viewBox]);
  return (
    <Card ref={viewBox}>
      <Flex
        align='flex-start'
        style={{
          height: maxYOffset + 190,
          padding: 60,
          position: 'relative',
          overflowY: 'auto',
        }}>
        {distances.map(({ driver, x, y, carSizePx, gap }) => {
          return (
            <Flex
              align='center'
              style={{
                flexDirection: y < 0 ? 'column' : 'column-reverse',
                position: 'absolute',
                left: 20,
                transform: `translateY(${y}px) translateX(${x}px)`,
              }}>
              <Flex
                align='center'
                vertical
                style={{
                  flexDirection: y < 0 ? 'column' : 'column-reverse',
                  transform: `translateY(${
                    (-1 * (y / Math.abs(y)) * carSizePx) / 3
                  }px)`,
                }}>
                <Flex align='center' vertical>
                  <Text style={{ textAlign: 'center' }}>
                    {driver.name_acronym}
                  </Text>
                  <Text style={{ fontSize: 10, textAlign: 'center' }}>
                    {x === 0 ? 'Leader' : `+${gap}s`}
                  </Text>
                </Flex>
                {y < 0 ? <CaretDownFilled /> : <CaretUpFilled />}
              </Flex>
              <Image
                src='/car2026.svg'
                width={500}
                height={500}
                alt='car'
                style={{
                  width: carSizePx,
                  height: carSizePx,
                  filter: `hue-rotate(${
                    new Color(`#${driver.team_colour}`).hsl.h ?? 0
                  }deg) saturate(${new Color(`#${driver.team_colour}`).hsl.s}%)
                 `,
                  transform: 'rotate(-90deg)',
                }}
                title={driver.full_name}
              />
            </Flex>
          );
        })}
        <div>
          {axis.map(({ offset, label }) => (
            <div
              style={{
                position: 'absolute',
                bottom: 5,
                left: 20,
                width: 1,
                transform: `translateX(${offset}px)`,
              }}>
              {label}
            </div>
          ))}
        </div>
      </Flex>
    </Card>
  );
};

export default QualificationGapsGraphView;
