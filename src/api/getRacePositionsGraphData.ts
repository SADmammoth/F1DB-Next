import Color from 'colorjs.io';
import {
  Driver,
  Lap,
  Pit,
  Position,
  RaceControl,
  SessionResult,
} from '@/lib/services/OpenF1ApiService';
import { cacheLife } from 'next/cache';
import { getDrivers } from './getDrivers';
import { getRacePositions } from './getRacePositions';
import { getRaceControlEvents } from './getRaceControlEvents';
import { getLaps } from './getLaps';
import { getPits } from './getPits';
import { getSessionResultsData } from './getSessionResultsData';
import {
  PositionData,
  PositionDataExtended,
  RacePositionsGraphData,
} from '../lib/types/positions';
import { ResponseType } from '@/lib/services/CachingService';

export async function getRacePositionsGraphData(
  sessionKey: string
): Promise<ResponseType<RacePositionsGraphData>> {
  'use cache';
  cacheLife('days');

  const {
    results: positions,
    cached: positionsCached,
    error: positionsError,
  } = await getRacePositions(sessionKey);
  const {
    results: drivers,
    cached: driversCached,
    error: driversError,
  } = await getDrivers(sessionKey);
  const {
    results: raceControl,
    cached: raceControlCached,
    error: raceControlError,
  } = await getRaceControlEvents({
    sessionKey,
    categories: ['SafetyCar', 'SessionStatus', 'Other'],
  });

  const {
    results: laps,
    cached: lapsCached,
    error: lapsError,
  } = await getLaps(sessionKey);
  const {
    results: pits,
    cached: pitsCached,
    error: pitsError,
  } = await getPits(sessionKey);
  const {
    results: sessionResults,
    cached: sessionResultsCached,
    error: sessionResultsError,
  } = await getSessionResultsData(sessionKey);

  if (
    !(positions instanceof Array) ||
    !(drivers instanceof Array) ||
    !(raceControl instanceof Array) ||
    !(laps instanceof Array) ||
    !(pits instanceof Array) ||
    !(sessionResults instanceof Array)
  ) {
    return {
      results: null,
      error: true,
      cached: false,
    };
  }

  const graphData = mapToGraphData(
    positions,
    drivers,
    raceControl,
    laps,
    pits,
    sessionResults
  );

  return {
    results: graphData,
    error:
      positionsError ||
      driversError ||
      raceControlError ||
      lapsError ||
      pitsError ||
      sessionResultsError,
    cached:
      positionsCached ||
      driversCached ||
      raceControlCached ||
      lapsCached ||
      pitsCached ||
      sessionResultsCached,
  };
}

function getPitPositions(pits: Pit[], positions: Position[]) {
  return pits.map((pit) => {
    const reversePositionsTimeline = positions.toSorted(
      (a, b) => new Date(b.date).valueOf() - new Date(a.date).valueOf()
    );
    const lastPosition = reversePositionsTimeline.findIndex(
      ({ driver_number, date }) => {
        return (
          driver_number === pit.driver_number &&
          new Date(pit.date) > new Date(date)
        );
      }
    );
    return {
      date: new Date(pit.date).toISOString(),
      type: 'pit',
      driver_number: pit.driver_number,
      position: reversePositionsTimeline[lastPosition]?.position,
      meeting_key: 0,
      session_key: 0,
    };
  });
}

function getSafetyCarsDates(
  raceControlEvents: RaceControl[],
  raceStartTime: Date
) {
  const safetyCarsDates = [];
  let deployedDate = null;

  console.log(raceControlEvents);
  for (let i = 0; i < raceControlEvents.length; i++) {
    if (
      raceControlEvents[i].category === 'SafetyCar' &&
      deployedDate === null &&
      new Date(raceControlEvents[i].date) > new Date(raceStartTime) &&
      raceControlEvents[i].message.includes('DEPLOYED')
    ) {
      deployedDate = raceControlEvents[i].date;
      continue;
    }
    if (
      (deployedDate &&
        ((raceControlEvents[i].category === 'SafetyCar' &&
          raceControlEvents[i].message.includes('ENDING')) ||
          raceControlEvents[i].message.includes('SESSION ABORTED') ||
          (raceControlEvents[i].category === 'Other' &&
            raceControlEvents[i].message.includes('OVERTAKE ENABLED')))) ||
      (deployedDate && i === raceControlEvents.length - 1)
    ) {
      safetyCarsDates.push({
        date: [new Date(deployedDate), new Date(raceControlEvents[i].date)],
      });
      deployedDate = null;
    }
  }

  return safetyCarsDates;
}

function getLastPositionsBeforeRetired(
  sessionResults: SessionResult[],
  positions: Position[]
) {
  return sessionResults
    .filter(({ dnf, dns }) => dnf || dns)
    .map(({ driver_number }) => {
      const position = positions
        .toSorted(
          (a, b) => new Date(b.date).valueOf() - new Date(a.date).valueOf()
        )
        .find((position) => position.driver_number === driver_number);

      if (position) {
        return {
          ...position,
          date: new Date(new Date(position.date).valueOf() + 100).toISOString(),
          type: 'retired',
        };
      }
    })
    .filter((position) => position !== undefined);
}

function extendPositionsData(
  positions: PositionData[],
  driverDataByNumber: Partial<
    Record<number, { driver: Driver; colorCollisions?: Driver[] }>
  >
) {
  return positions.map((position) => {
    const driverData = driverDataByNumber[position.driver_number];

    return {
      ...position,
      color: driverData && `#${driverData.driver.team_colour}`,
      driverNameAcronym: driverData?.driver.name_acronym,
      driverLastName: driverData?.driver.last_name,
      lineVariantNumber:
        driverData?.colorCollisions?.findIndex(
          ({ driver_number }) => driver_number === position.driver_number
        ) ?? 0,
      date: new Date(position.date),
      positionLabel:
        position.type === 'pit' ? 'Pitted' : `P${position.position}`,
    };
  });
}

function duplicatePositions(positions: PositionDataExtended[]) {
  return positions
    .toSorted((a, b) => new Date(a.date).valueOf() - new Date(b.date).valueOf())
    .map((position, i) => {
      const previousPositions = positions
        .slice(0, i)
        .filter(
          ({ driver_number }) => driver_number === position.driver_number
        );
      const previousPosition = previousPositions[previousPositions.length - 1];
      if (!previousPosition) {
        return [position];
      }
      return [
        {
          ...position,
          date: new Date(
            Math.max(
              previousPosition.date.valueOf(),
              position.date.valueOf() - 50000
            )
          ),
          position: previousPosition.position,
        },
        position,
      ];
    })
    .flat();
}

export function mapToGraphData(
  positions: Position[],
  drivers: Driver[],
  raceControl: RaceControl[],
  laps: Lap[],
  pits: Pit[],
  sessionResults: SessionResult[]
) {
  const finishedDrivers = sessionResults
    .filter(({ dnf, dns }) => !dnf && !dns)
    .toSorted((a, b) => a.position - b.position);
  const lastFinishedDriver =
    finishedDrivers[finishedDrivers.length - 1].driver_number;

  const positionsData: PositionData[] = [...positions];

  const pitPositions = getPitPositions(pits, positionsData);
  positionsData.push(...pitPositions);

  const lastPositionsBeforeRetired = getLastPositionsBeforeRetired(
    sessionResults,
    positionsData
  );
  positionsData.push(...lastPositionsBeforeRetired);

  const startingPositions = positionsData
    .toSorted((a, b) => new Date(a.date).valueOf() - new Date(b.date).valueOf())
    .filter(
      ({ driver_number }, i, positions) =>
        positions.findIndex(
          (position) => position.driver_number === driver_number
        ) === i
    );

  const driverDataByNumber = Object.fromEntries(
    startingPositions.map(({ driver_number }) => {
      const driver = drivers.find((d) => d.driver_number === driver_number);
      if (!driver) {
        return [driver_number, undefined];
      }
      const colorCollisions = drivers
        .filter(({ team_colour }) => {
          const colorDiff = new Color(`#${team_colour}`).distance(
            new Color(`#${driver?.team_colour}`)
          );

          return colorDiff < 20;
        })
        .toSorted((a, b) => a.driver_number - b.driver_number);
      return [driver_number, { driver, colorCollisions }];
    })
  );

  const positionsDataExtendedUnfiltered: PositionDataExtended[] =
    extendPositionsData(positionsData, driverDataByNumber);

  const positionsDataExtended: PositionDataExtended[] = [];

  const startingPositionsExtended = extendPositionsData(
    startingPositions,
    driverDataByNumber
  );

  const racePositions = positionsDataExtendedUnfiltered.filter(
    ({ driver_number }, i, positions) =>
      positions.findIndex(
        (position) => position.driver_number === driver_number
      ) !== i
  );

  positionsDataExtended.push(...racePositions);

  const secondRacePositions = racePositions.filter(
    ({ driver_number }, i, positions) =>
      positions.findIndex(
        (position) => position.driver_number === driver_number
      ) === i
  );

  const raceStartTime = new Date(secondRacePositions[0].date);

  const finalLap = laps
    .filter(({ driver_number }) => lastFinishedDriver === driver_number)
    .toSorted(
      (a, b) =>
        new Date(b.date_start).valueOf() - new Date(a.date_start).valueOf()
    )[0];

  const raceEndTime = new Date(
    new Date(finalLap?.date_start).valueOf() + finalLap?.lap_duration * 1000
  );

  const finalPositions = positionsDataExtendedUnfiltered
    .toSorted((a, b) => new Date(b.date).valueOf() - new Date(a.date).valueOf())
    .filter(
      ({ driver_number }, i, positions) =>
        positions.findIndex(
          (position) => position.driver_number === driver_number
        ) === i
    )
    .map((all) => ({
      ...all,
      date: raceEndTime,
    }));

  const leader = finalPositions.find(({ position }) => position === 1);
  const leaderLaps = leader
    ? laps.filter(({ driver_number }) => leader.driver_number === driver_number)
    : [];

  const leaderFinishTime = new Date(
    new Date(leaderLaps[leaderLaps.length - 1].date_start).valueOf() +
      leaderLaps[leaderLaps.length - 1].lap_duration * 1000
  );

  const leaderLapsByDateMap = new Map<Date, string>([
    ...leaderLaps.map(
      ({ date_start, lap_number }) =>
        [new Date(date_start), lap_number.toString()] as [Date, string]
    ),
    [leaderFinishTime, 'F'],
  ]);

  const raceLength = raceEndTime.valueOf() - raceStartTime.valueOf();
  const dataPadding = raceLength * 0.02;

  const startingPositionsTrunc = startingPositionsExtended.map((position) => ({
    ...position,
    date: new Date(raceStartTime),
  }));
  positionsDataExtended.push(...startingPositionsTrunc);

  const startingPositionsPadding = startingPositionsTrunc.map((position) => ({
    ...position,
    date: new Date(new Date(raceStartTime).valueOf() - dataPadding),
  }));
  positionsDataExtended.push(...startingPositionsPadding);

  const finishedPositions = finalPositions.filter(
    ({ type }) => type !== 'retired'
  );
  positionsDataExtended.push(...finishedPositions);

  const finishedPositionsPadding = finishedPositions.map((position) => ({
    ...position,
    type: '',
    date: new Date(new Date(raceEndTime).valueOf() + dataPadding),
  }));
  positionsDataExtended.push(...finishedPositionsPadding);

  const dataByStartingPosition = Object.fromEntries(
    startingPositionsExtended.map((data) => [data.position, data])
  );

  const dataByFinalPosition = Object.fromEntries(
    finalPositions.map((data) => [data.position, data])
  );

  const safetyCarsDates = getSafetyCarsDates(raceControl, raceStartTime);
  const redFlagsDates = raceControl
    .filter(({ category }) => category === 'SessionStatus')
    .map(({ message, date }, i, statuses) =>
      message === 'SESSION ABORTED'
        ? {
            date: [
              new Date(date),
              new Date(
                statuses
                  .slice(i + 1)
                  .find(({ message }) => message === 'SESSION STARTED')?.date ??
                  ''
              ),
            ],
          }
        : null
    )
    .filter((status) => status !== null);

  return {
    positionsDataExtended: duplicatePositions(
      positionsDataExtended
        .toSorted(
          (a, b) => new Date(a.date).valueOf() - new Date(b.date).valueOf()
        )
        .filter(
          ({ date }) =>
            date.valueOf() >= raceStartTime.valueOf() - dataPadding * 2 &&
            date.valueOf() <= raceEndTime.valueOf() + dataPadding * 2
        )
        .filter(({ position }) => position < startingPositions.length)
    ),
    pitPositions: positionsDataExtended.filter(({ type }) => type === 'pit'),
    leaderLapsByDateMap,
    dataByStartingPosition,
    dataByFinalPosition,
    raceStartTime,
    raceEndTime,
    safetyCarsDates,
    redFlagsDates,
  };
}
