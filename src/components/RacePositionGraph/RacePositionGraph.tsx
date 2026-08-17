import React from 'react';
import RacePositionGraphView from './RacePositionGraphView';
import { DataService } from '@/services/DataService';
import { getGraphData } from './getGraphData';

type Props = {
  meeting: string;
  session: string;
};

const RacePositionGraph: React.FC<Props> = async ({ meeting, session }) => {
  const { results: positionStats, error: positionStatsError } =
    await DataService.positionStats(session);
  const { results: drivers, error: driversError } = await DataService.drivers(
    meeting,
    null,
    session
  );
  const { results: raceControl, error: raceControlError } =
    await DataService.raceControl(session, ['SafetyCar', 'SessionStatus']);
  const { results: laps, error: lapsError } = await DataService.laps(session);
  const { results: pits, error: pitsError } = await DataService.pits(session);
  const { results: sessionResults, error: sessionResultsError } =
    await DataService.sessionResults([session]);

  if (
    positionStatsError ||
    driversError ||
    raceControlError ||
    lapsError ||
    pitsError ||
    sessionResultsError
  ) {
    return null;
  }

  return (
    <RacePositionGraphView
      {...getGraphData(
        positionStats,
        drivers.filter(
          (d, i, drivers) =>
            drivers.findIndex(
              ({ driver_number }) => driver_number === d.driver_number
            ) === i
        ),
        raceControl,
        laps,
        pits,
        sessionResults
      )}
    />
  );
};

export default RacePositionGraph;
